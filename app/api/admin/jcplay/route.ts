import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '../../../../lib/admin-auth';

export async function POST(request: Request) {
  const session = await verifyAdminRequest(request);
  if (!session.valid) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const secret = process.env.INTERNAL_ADMIN_SECRET;
  if (!secret) {
    return NextResponse.json({ ok: false, error: 'Missing INTERNAL_ADMIN_SECRET on Admin Panel' }, { status: 500 });
  }
  try {
    const body = await request.json();
    const res = await fetch('https://painggyishop.cyou/api/jcplay/order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-internal-secret': secret,
      },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Proxy error' }, { status: 500 });
  }
}
