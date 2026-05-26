import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Item from '@/models/item';
import { uploadImage, deleteImage } from '@/lib/cloudinary';

// PUT /api/admin/items/:id - Update item
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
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
    const existingImagesJson = formData.get('existingImages') as string;
    
    // Get new images
    const thumbnailFile = formData.get('thumbnail') as File | null;
    const imageFiles = formData.getAll('images') as File[];

    await connectDB();

    // Check if item exists
    const existingItem = await Item.findById(id);
    if (!existingItem) {
      return NextResponse.json(
        { error: 'Item not found' },
        { status: 404 }
      );
    }

    // Check if product code is being updated and already exists
    if (productCode && productCode !== existingItem.productCode) {
      const codeExists = await Item.findOne({ productCode, _id: { $ne: id } });
      if (codeExists) {
        return NextResponse.json(
          { error: 'Item with this product code already exists' },
          { status: 409 }
        );
      }
    }

    // Build update data
    const updateData: any = {};
    if (productCode !== undefined) updateData.productCode = productCode;
    if (name !== undefined) updateData.name = name;
    if (category !== undefined) updateData.category = category;
    if (price !== undefined) updateData.price = price;
    if (stock !== undefined) updateData.stock = stock;
    if (description !== undefined) updateData.description = description || null;
    if (packSize !== undefined) updateData.packSize = packSize || null;
    if (brand !== undefined) updateData.brand = brand || null;
    if (formData.get('isActive') !== null) updateData.isActive = isActive;
    updateData.updatedAt = new Date();

    // Handle thumbnail update
    if (thumbnailFile && thumbnailFile.size > 0) {
      // Delete old thumbnail if exists
      if (existingItem.thumbnail?.public_id) {
        await deleteImage(existingItem.thumbnail.public_id);
      }
      // Upload new thumbnail
      const bytes = await thumbnailFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64 = `data:${thumbnailFile.type};base64,${buffer.toString('base64')}`;
      updateData.thumbnail = await uploadImage(base64, 'manhattan/thumbnails');
    }

    // Handle images update
    const existingImages = existingImagesJson ? JSON.parse(existingImagesJson) : existingItem.images || [];
    const newImages = [];
    
    // Upload new images
    for (const file of imageFiles) {
      if (file && file.size > 0) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const base64 = `data:${file.type};base64,${buffer.toString('base64')}`;
        const uploaded = await uploadImage(base64, 'manhattan/images');
        newImages.push(uploaded);
      }
    }
    
    // Merge existing and new images
    updateData.images = [...existingImages, ...newImages];

    // Find images that were removed
    const removedImages = existingItem.images?.filter(
      (img: any) => !updateData.images.find((newImg: any) => newImg.public_id === img.public_id)
    ) || [];
    
    // Delete removed images from cloudinary
    for (const img of removedImages) {
      if (img.public_id) {
        await deleteImage(img.public_id);
      }
    }

    const updatedItem = await Item.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    ).populate('category', 'name');

    return NextResponse.json({
      success: true,
      message: 'Item updated successfully',
      item: updatedItem,
    });
  } catch (error) {
    console.error('Update item error:', error);
    return NextResponse.json(
      { error: 'Failed to update item' },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/items/:id - Delete item
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await connectDB();

    // Check if item exists
    const item = await Item.findById(id);
    if (!item) {
      return NextResponse.json(
        { error: 'Item not found' },
        { status: 404 }
      );
    }

    // Delete thumbnail from cloudinary
    if (item.thumbnail?.public_id) {
      await deleteImage(item.thumbnail.public_id);
    }

    // Delete images from cloudinary
    if (item.images && item.images.length > 0) {
      for (const img of item.images) {
        if (img.public_id) {
          await deleteImage(img.public_id);
        }
      }
    }

    await Item.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: 'Item deleted successfully',
    });
  } catch (error) {
    console.error('Delete item error:', error);
    return NextResponse.json(
      { error: 'Failed to delete item' },
      { status: 500 }
    );
  }
}
