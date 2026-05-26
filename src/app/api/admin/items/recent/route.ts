import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Item from '@/models/item';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '5');

    await connectDB();

    const items = await Item.find()
      .populate('category', 'name')
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    // Transform to match frontend interface
    const transformedItems = items.map((item: any) => ({
      id: item._id.toString(),
      name: item.name,
      price: item.price,
      stock: item.stock,
      images: item.images?.map((img: any) => img.url) || [],
      categoryName: item.category?.name || '',
    }));

    return NextResponse.json(transformedItems);
  } catch (error) {
    console.error('Get recent items error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch recent items' },
      { status: 500 }
    );
  }
}
