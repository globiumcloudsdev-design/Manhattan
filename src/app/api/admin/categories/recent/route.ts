import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Category from '@/models/category';
import Item from '@/models/item';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '5');

    await connectDB();

    const categories = await Category.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    // Get item count for each category
    const categoriesWithCount = await Promise.all(
      categories.map(async (category: any) => {
        const itemCount = await Item.countDocuments({ category: category._id });
        return {
          id: category._id.toString(),
          name: category.name,
          slug: category.slug,
          itemCount,
        };
      })
    );

    return NextResponse.json(categoriesWithCount);
  } catch (error) {
    console.error('Get recent categories error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch recent categories' },
      { status: 500 }
    );
  }
}
