import { NextRequest, NextResponse } from 'next/server';
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  signSession,
  verifyPasswordHash,
} from '@/lib/auth';

const attempts = new Map<string, { count: number; first: number }>();
const WINDOW = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

export async function POST(req: NextRequest) {
  const hash = process.env.CANDY_PASSWORD_HASH || '';
  const secret = process.env.CANDY_SESSION_SECRET || '';
  if (!hash || !secret) {
    return NextResponse.json({ error: 'Unlock is not configured' }, { status: 503 });
  }

  const ip = req.headers.get('x-forwarded-for') || 'unknown';
  const rec = attempts.get(ip);
  if (rec && Date.now() - rec.first < WINDOW && rec.count >= MAX_ATTEMPTS) {
    return NextResponse.json({ error: 'Too many attempts, try later' }, { status: 429 });
  }

  let password = '';
  try {
    const body = await req.json();
    password = String(body?.password ?? '');
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  if (!password || !(await verifyPasswordHash(password, hash))) {
    const next = rec && Date.now() - rec.first < WINDOW ? rec : { count: 0, first: Date.now() };
    next.count += 1;
    attempts.set(ip, next);
    return NextResponse.json({ error: 'Wrong password' }, { status: 401 });
  }

  attempts.delete(ip);
  const payload = `${Date.now() + SESSION_MAX_AGE * 1000}|${crypto.randomUUID()}`;
  const token = signSession(payload, secret);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
