import jwt from 'jsonwebtoken';
import { jwtVerify, SignJWT } from 'jose';

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || process.env.JWT_SECRET!;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || process.env.JWT_SECRET!;

// Convert secrets to Uint8Array for jose
const getSecret = (secret: string) => new TextEncoder().encode(secret);

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
  role: string;
}

// Generate short-lived access token (15 minutes) - Node.js API routes
export function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
}

// Generate long-lived refresh token (7 days) - Node.js API routes
export function generateRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
}

// Verify access token - Works in both Node.js and Edge Runtime
export async function verifyAccessToken(token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(ACCESS_TOKEN_SECRET));
    
    return {
      userId: payload.userId as string,
      email: payload.email as string,
      name: payload.fullname as string,
      role: payload.role as string,
    };
  } catch {
    return null;
  }
}

// Verify refresh token - Works in both Node.js and Edge Runtime
export async function verifyRefreshToken(token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(REFRESH_TOKEN_SECRET));
    return {
      userId: payload.userId as string,
      email: payload.email as string,
      name: payload.name as string,
      role: payload.role as string,
    };
  } catch {
    return null;
  }
}