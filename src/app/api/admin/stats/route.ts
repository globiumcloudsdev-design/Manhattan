import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Item from '@/models/item';
import Category from '@/models/category';

export async function GET() {
  try {
    await connectDB();

    const [totalItems, totalCategories] = await Promise.all([
      Item.countDocuments(),
      Category.countDocuments(),
    ]);

    // Calculate total revenue from all items (price * stock)
    const itemsAggregation = await Item.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: { $multiply: ['$price', '$stock'] } },
        },
      },
    ]);

    const totalRevenue = itemsAggregation[0]?.totalRevenue || 0;

    return NextResponse.json({
      totalItems,
      totalCategories,
      totalOrders: 0,
      totalUsers: 0,
      totalRevenue,
      todayOrders: 0,
    });
  } catch (error) {
    console.error('Get stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
