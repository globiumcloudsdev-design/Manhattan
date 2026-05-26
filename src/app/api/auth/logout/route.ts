import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/user';

export async function POST(req: NextRequest) {
  try {
    // Clear refresh token from database if user is logged in
    const refreshToken = req.cookies.get('refresh_token')?.value;
    if (refreshToken) {
      await connectDB();
      await User.updateOne(
        { refreshToken },
        { $set: { refreshToken: null, updatedAt: new Date() } }
      );
    }
  } catch (error) {
    console.error('Logout DB error:', error);
  }

  const response = NextResponse.json({
    success: true,
    message: 'Logged out successfully',
  });

  // Clear access token cookie
  response.cookies.set('access_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
    path: '/',
  });

  // Clear refresh token cookie
  response.cookies.set('refresh_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
    path: '/',
  });

  return response;
}
