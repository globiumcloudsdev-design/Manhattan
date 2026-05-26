import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Item from '@/models/item';
import '@/models/category'; // Import to register Category model for populate

export async function GET() {
  try {
    await connectDB();
    
    const items = await Item.find({ isActive: true })
      .populate('category', 'name')
      .sort({ createdAt: -1 })
      .lean();

    // Transform to match frontend Product interface
    const products = items.map((item: any) => ({
      id: item._id.toString(),
      productCode: item.productCode,
      name: item.name,
      category: item.category?.name || 'Uncategorized',
      price: item.price,
      stock: item.stock,
      description: item.description || '',
      packSize: item.packSize,
      brand: item.brand,
      image: item.thumbnail?.url || (item.images?.[0]?.url || '/placeholder.jpg'),
      thumbnail: item.thumbnail,
      images: item.images,
      isActive: item.isActive,
      specifications: [item.brand, item.packSize].filter(Boolean),
    }));

    return NextResponse.json(products);
  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
