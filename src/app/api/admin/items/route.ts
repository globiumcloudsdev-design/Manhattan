import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Item from '@/models/item';
import { uploadImage } from '@/lib/cloudinary';

// GET /api/admin/items - Get all items with pagination
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const all = searchParams.get('all') === 'true';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category');
    const isActive = searchParams.get('isActive');

    await connectDB();

    // Build query
    const query: any = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { productCode: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
      ];
    }
    if (category) {
      query.category = category;
    }
    if (isActive !== null && isActive !== '') {
      query.isActive = isActive === 'true';
    }

    // Return all items without pagination if ?all=true
    if (all) {
      const items = await Item.find(query)
        .populate('category', 'name')
        .sort({ createdAt: -1 })
        .lean();
      
      // Transform category object to categoryName string
      const transformedItems = items.map((item: any) => ({
        ...item,
        categoryName: item.category?.name || '',
        category: item.category?._id?.toString() || item.category,
      }));
      
      return NextResponse.json(transformedItems);
    }

    // Calculate skip
    const skip = (page - 1) * limit;

    // Get total count
    const totalItems = await Item.countDocuments(query);

    // Get items with pagination
    const items = await Item.find(query)
      .populate('category', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    // Transform category object to categoryName string
    const transformedItems = items.map((item: any) => ({
      ...item,
      categoryName: item.category?.name || '',
      category: item.category?._id?.toString() || item.category,
    }));

    const totalPages = Math.ceil(totalItems / limit);

    return NextResponse.json({
      success: true,
      items: transformedItems,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error('Get items error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch items' },
      { status: 500 }
    );
  }
}

// POST /api/admin/items - Create new item
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    
    // Extract fields
    const productCode = formData.get('productCode') as string;
    const name = formData.get('name') as string;
    const category = formData.get('category') as string;
    const priceValue = formData.get('price') as string;
    const parsedPrice = priceValue ? parseFloat(priceValue) : undefined;
    const price = parsedPrice !== undefined && !isNaN(parsedPrice) ? parsedPrice : 0;
    
    const stockValue = formData.get('stock') as string;
    const parsedStock = stockValue ? parseInt(stockValue) : undefined;
    const stock = parsedStock !== undefined && !isNaN(parsedStock) ? parsedStock : 0;
    const description = formData.get('description') as string;
    const packSize = formData.get('packSize') as string;
    const brand = formData.get('brand') as string;
    const isActive = formData.get('isActive') === 'true';
    
    // Get images
    const thumbnailFile = formData.get('thumbnail') as File | null;
    const imageFiles = formData.getAll('images') as File[];

    // Validation
    if (!productCode || !name || !category) {
      return NextResponse.json(
        { error: 'Product code, name, and category are required' },
        { status: 400 }
      );
    }

    await connectDB();

    // Check for duplicate product code
    const { default: Item } = await import('@/models/item');
    const existingItem = await Item.findOne({ productCode });
    if (existingItem) {
      return NextResponse.json(
        { error: 'Item with this product code already exists' },
        { status: 409 }
      );
    }

    // Upload thumbnail if provided
    let thumbnail = null;
    if (thumbnailFile && thumbnailFile.size > 0) {
      const bytes = await thumbnailFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64 = `data:${thumbnailFile.type};base64,${buffer.toString('base64')}`;
      thumbnail = await uploadImage(base64, 'manhattan/thumbnails');
    }

    // Upload additional images
    const images = [];
    for (const file of imageFiles) {
      if (file && file.size > 0) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const base64 = `data:${file.type};base64,${buffer.toString('base64')}`;
        const uploaded = await uploadImage(base64, 'manhattan/images');
        images.push(uploaded);
      }
    }

    // Create item
    const item = new Item({
      productCode,
      name,
      category,
      price,
      stock,
      description: description || null,
      packSize: packSize || null,
      brand: brand || null,
      thumbnail,
      images,
      isActive,
    });

    await item.save();

    const populatedItem = await Item.findById(item._id)
      .populate('category', 'name')
      .lean();

    return NextResponse.json(
      {
        success: true,
        message: 'Item created successfully',
        item: populatedItem,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create item error:', error);
    return NextResponse.json(
      { error: 'Failed to create item' },
      { status: 500 }
    );
  }
}
