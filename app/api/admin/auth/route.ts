import { NextResponse } from 'next/server';
import {
  buildAdminCookieHeader,
  buildClearAdminCookieHeader,
  createAdminSessionToken,
  timingSafeEqualStr,
  verifyAdminRequest,
} from '../../../../lib/admin-auth';

// Simple per-IP brute-force protection (5 failed attempts -> 15 min lockout)
const loginAttempts = new Map<string, { count: number; lockUntil: number }>();
const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

function getClientIp(request: Request): string {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

export async function GET(request: Request) {
  const session = await verifyAdminRequest(request);
  if (!session.valid) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, username: session.username });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const now = Date.now();
  const record = loginAttempts.get(ip);

  if (record && record.lockUntil > now) {
    const minsLeft = Math.ceil((record.lockUntil - now) / 60000);
    return NextResponse.json(
      { ok: false, error: `Too many failed attempts. Try again in ${minsLeft} minute(s).` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const inputUser = String(body?.username || '').trim();
    const inputPass = String(body?.password || '');

    const envUser = process.env.ADMIN_USERNAME;
    const envPass = process.env.ADMIN_PASSWORD;

    if (!envUser || !envPass) {
      return NextResponse.json(
        { ok: false, error: 'Server missing ADMIN_USERNAME / ADMIN_PASSWORD env variables.' },
        { status: 500 }
      );
    }

    const [userOk, passOk] = await Promise.all([
      timingSafeEqualStr(inputUser, envUser),
      timingSafeEqualStr(inputPass, envPass),
    ]);

    if (!userOk || !passOk) {
      const nextCount = (record?.count || 0) + 1;
      loginAttempts.set(ip, {
        count: nextCount,
        lockUntil: nextCount >= MAX_ATTEMPTS ? now + LOCK_MS : 0,
      });
      await new Promise((r) => setTimeout(r, 400));
      return NextResponse.json({ ok: false, error: 'Invalid credentials' }, { status: 401 });
    }

    loginAttempts.delete(ip);
    const token = await createAdminSessionToken(envUser);
    const res = NextResponse.json({ ok: true, authenticated: true, username: envUser });
    res.headers.set('Set-Cookie', buildAdminCookieHeader(token));
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true, authenticated: false });
  res.headers.set('Set-Cookie', buildClearAdminCookieHeader());
  return res;
}