import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, verifySession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const secret = process.env.CANDY_SESSION_SECRET || '';
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const valid = Boolean(secret) && verifySession(token, secret);
  return NextResponse.json({ authenticated: valid });
}
