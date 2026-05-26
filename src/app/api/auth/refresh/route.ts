import { NextRequest, NextResponse } from 'next/server';
import { verifyRefreshToken, generateAccessToken, generateRefreshToken, TokenPayload } from '@/lib/jwt';
import { connectDB } from '@/lib/db';
import User from '@/models/user';

export async function POST(req: NextRequest) {
  try {
    const cookieStore = req.cookies;
    const refreshToken = cookieStore.get('refresh_token')?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { error: 'Refresh token not found' },
        { status: 401 }
      );
    }

    // Verify refresh token
    const payload = await verifyRefreshToken(refreshToken);
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid refresh token' },
        { status: 401 }
      );
    }

    // Check if user still exists and refresh token matches
    await connectDB();
    const user = await User.findById(payload.userId);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 401 }
      );
    }

    // Match cookie refresh token with DB refresh token
    if (user.refreshToken !== refreshToken) {
      return NextResponse.json(
        { error: 'Refresh token mismatch. Please login again.' },
        { status: 401 }
      );
    }

    // Generate new tokens (token rotation)
    const tokenPayload: TokenPayload = {
      userId: user._id.toString(),
      email: user.email,
      name: user.fullName || user.name,
      role: user.role,
    };

    const newAccessToken = generateAccessToken(tokenPayload);
    const newRefreshToken = generateRefreshToken(tokenPayload);

    // Save new refresh token to database
    user.refreshToken = newRefreshToken;
    user.updatedAt = new Date();
    await user.save();

    const response = NextResponse.json({
      success: true,
      message: 'Tokens refreshed successfully',
    });

    // Set new access token cookie
    response.cookies.set('access_token', newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 15, // 15 minutes
      path: '/',
    });

    // Set new refresh token cookie (rotation)
    response.cookies.set('refresh_token', newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Refresh token error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
