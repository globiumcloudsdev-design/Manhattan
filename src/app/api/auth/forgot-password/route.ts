import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/user';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    // Validation
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Connect to database
    await connectDB();

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      // Return success even if user doesn't exist for security reasons
      return NextResponse.json({
        success: true,
        message: 'If an account with that email exists, we have sent password reset instructions.',
      });
    }

    // In a production app, you would:
    // 1. Generate a password reset token
    // 2. Save it to the database with an expiration time
    // 3. Send an email with a reset link containing the token

    // For now, we just return a success message
    // TODO: Implement email sending functionality

    return NextResponse.json({
      success: true,
      message: 'Password reset instructions sent to your email.',
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
