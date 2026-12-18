import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '../../../../lib/admin-auth';

export const runtime = 'nodejs';
export const maxDuration = 60;

async function safeJson(res: Response) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { ok: false, error: text.slice(0, 300) || `HTTP ${res.status}` };
  }
}

export async function GET(request: Request) {
  const session = await verifyAdminRequest(request);
  if (!session.valid) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const secret = process.env.INTERNAL_ADMIN_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: 'Missing INTERNAL_ADMIN_SECRET on Admin Panel' },
      { status: 500 }
    );
  }
  try {
    const { searchParams } = new URL(request.url);
    const product = (searchParams.get('product') || 'smileonecode').trim();
    const refresh = searchParams.get('refresh') === '1' ? '&refresh=1' : '';
    const only = searchParams.get('only') === 'list' ? '&only=list' : '';

    const res = await fetch(
      `https://painggyishop.cyou/api/jcplay/prices?product=${encodeURIComponent(product)}${refresh}${only}`,
      {
        method: 'GET',
        headers: {
          'x-internal-secret': secret,
        },
        cache: 'no-store',
      }
    );
    const data = await safeJson(res);
    return NextResponse.json(data, { status: res.status });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Proxy error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await verifyAdminRequest(request);
  if (!session.valid) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const secret = process.env.INTERNAL_ADMIN_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: 'Missing INTERNAL_ADMIN_SECRET on Admin Panel' },
      { status: 500 }
    );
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
    const data = await safeJson(res);
    return NextResponse.json(data, { status: res.status });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Proxy error' }, { status: 500 });
  }
}