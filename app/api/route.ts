import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const TELEGRAM_BOT_TOKEN = '8911924033:AAHoXq6poQPUBkOhT1nOLRr2ZmrCDbH_2lc';
const TELEGRAM_CHAT_ID = '1934339791';
const FAZER_API_KEY = 'fc_b81b5a48bd470b2a29e6de1b';
const FZR_BASE = 'https://api.fzr.cards';

const supabaseUrl = 'https://admin.painggyishop.cyou/api/supabase';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlamZoc3V3YWptemlrbXVkbWNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA4NzUsImV4cCI6MjEwMzMzNjg3NX0.x3EVXbqCmrq0yiGlKI6GrWadKWU9TuXKs5F3w8uJNQA';
const supabase = createClient(supabaseUrl, supabaseKey);

function getFzrHeaders(extraHeaders?: Record<string, string>) {
  return {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'Mozilla/5.0 (compatible; PaingGyiAdmin/1.0)',
    Authorization: `Bearer ${FAZER_API_KEY}`,
    ...(extraHeaders || {}),
  };
}

function parseUsdPrice(o: any): number {
  const candidates = [
    o?.reseller_price,
    o?.final_price,
    o?.discounted_price,
    o?.net_price,
    o?.user_price,
    o?.price_usd,
    o?.usd_price,
    o?.price,
    o?.usd,
    o?.cost,
    o?.amount,
    o?.unit_price,
    o?.rate,
    o?.pricing?.reseller_price,
    o?.pricing?.final_price,
    o?.pricing?.usd,
    o?.pricing?.price,
    o?.price?.usd,
    o?.price?.amount,
  ];
  for (const val of candidates) {
    if (typeof val === 'number' && val > 0) return val;
    if (typeof val === 'string') {
      const cleaned = val.replace(/[^0-9.]/g, '');
      const num = parseFloat(cleaned);
      if (!Number.isNaN(num) && num > 0) return num;
    }
  }
  return 0;
}

async function safeJsonFetch(url: string, init: RequestInit, retries = 2) {
  let lastError: any = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, init);
      const rawText = await res.text();
      try {
        const parsed = JSON.parse(rawText);
        return { ok: res.ok, status: res.status, data: parsed };
      } catch {
        const snippet = rawText.replace(/\s+/g, ' ').trim().slice(0, 220);
        return {
          ok: false,
          status: res.status,
          data: {
            ok: false,
            success: false,
            httpStatus: res.status,
            endpoint: url,
            error: `Non-JSON response (HTTP ${res.status}): ${snippet}`,
          },
        };
      }
    } catch (err: any) {
      lastError = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
      }
    }
  }

  return {
    ok: false,
    status: 502,
    data: {
      ok: false,
      success: false,
      endpoint: url,
      error: lastError?.cause?.message || lastError?.message || 'Network fetch failed',
    },
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action') || 'balance';

    if (action === 'balance') {
      const candidatePaths = [
        '/api/v2/account',
        '/api/v2/account/balance',
        '/api/v2/me',
        '/api/v2/balance',
      ];

      for (const path of candidatePaths) {
        const result = await safeJsonFetch(`${FZR_BASE}${path}`, {
          method: 'GET',
          headers: getFzrHeaders(),
          cache: 'no-store',
        });

        if (result.ok && result.data) {
          const d = result.data;
          const bal =
            d?.balance ??
            d?.usd_balance ??
            d?.usd ??
            d?.account?.balance ??
            d?.account?.usd_balance ??
            d?.data?.balance ??
            d?.data?.usd_balance ??
            d?.data?.usd;

          return NextResponse.json({
            ok: true,
            source: path,
            balance: bal ?? 0,
            data: d,
          });
        }
      }

      return NextResponse.json(
        { ok: false, error: 'Balance endpoint not found on api.fzr.cards' },
        { status: 404 }
      );
    }

    if (action === 'categories') {
      const result = await safeJsonFetch(`${FZR_BASE}/api/v2/topups`, {
        method: 'GET',
        headers: getFzrHeaders(),
        cache: 'no-store',
      });

      if (!result.ok) {
        return NextResponse.json(result.data, { status: result.status || 502 });
      }

      const d = result.data;
      const categories = Array.isArray(d)
        ? d
        : d?.topups || d?.categories || d?.items || d?.data || [];

      return NextResponse.json({
        ok: true,
        categories,
        raw: d,
      });
    }

    if (action === 'offers') {
      const categoryId = searchParams.get('category_id') || '';
      const url = `${FZR_BASE}/api/v2/topups/offers${
        categoryId ? `?category_id=${encodeURIComponent(categoryId)}` : ''
      }`;
      const result = await safeJsonFetch(url, {
        method: 'GET',
        headers: getFzrHeaders(),
        cache: 'no-store',
      });

      if (!result.ok) {
        return NextResponse.json(result.data, { status: result.status || 502 });
      }

      const d = result.data;
      const offers = Array.isArray(d)
        ? d
        : d?.offers || d?.items || d?.data || [];

      return NextResponse.json({
        ok: true,
        offers,
        raw: d,
      });
    }

    if (action === 'all_offers') {
      const catRes = await safeJsonFetch(`${FZR_BASE}/api/v2/topups`, {
        method: 'GET',
        headers: getFzrHeaders(),
        cache: 'no-store',
      });

      if (!catRes.ok) {
        return NextResponse.json(catRes.data, { status: catRes.status || 502 });
      }

      const d = catRes.data;
      const categories = Array.isArray(d)
        ? d
        : d?.topups || d?.categories || d?.items || d?.data || [];

      const allOffers: any[] = [];
      let rawSample: any = null;
      const BATCH_SIZE = 4;

      for (let i = 0; i < categories.length; i += BATCH_SIZE) {
        const batch = categories.slice(i, i + BATCH_SIZE);
        const batchResults = await Promise.all(
          batch.map(async (c: any) => {
            const cid = String(c.category_id || c.id || c.slug || c.code || '');
            const cname = String(c.title || c.name || cid);
            if (!cid) return [];
            const r = await safeJsonFetch(
              `${FZR_BASE}/api/v2/topups/offers?category_id=${encodeURIComponent(cid)}`,
              { method: 'GET', headers: getFzrHeaders(), cache: 'no-store' },
              2
            );
            if (!r.ok) return [];
            const list = Array.isArray(r.data)
              ? r.data
              : r.data?.offers || r.data?.items || r.data?.data || [];
            if (!rawSample && list.length > 0) rawSample = list[0];
            return list.map((o: any) => ({
              ...o,
              category_id: String(o.category_id || cid),
              category_name: cname,
              offer_id: String(o.offer_id || o.id || ''),
              title: String(o.title || o.name || o.offer_id || ''),
              usd: parseUsdPrice(o),
            }));
          })
        );
        allOffers.push(...batchResults.flat());
        if (i + BATCH_SIZE < categories.length) {
          await new Promise((r) => setTimeout(r, 150));
        }
      }

      return NextResponse.json({
        ok: true,
        categoriesCount: categories.length,
        offersCount: allOffers.length,
        sampleOffer: rawSample,
        categories,
        offers: allOffers,
      });
    }

    if (action === 'order') {
      const orderId = searchParams.get('orderId') || '';
      if (!orderId) {
        return NextResponse.json({ ok: false, error: 'orderId is required' }, { status: 400 });
      }
      const result = await safeJsonFetch(
        `${FZR_BASE}/api/v2/orders/${encodeURIComponent(orderId)}`,
        {
          method: 'GET',
          headers: getFzrHeaders(),
          cache: 'no-store',
        }
      );
      return NextResponse.json(result.data, { status: result.status || 502 });
    }

    return NextResponse.json({ ok: false, error: 'Unsupported action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (body?.source === 'fzr_admin') {
      const { category_id, offer_id, fields = {}, idempotencyKey } = body;
      const headers = getFzrHeaders(
        idempotencyKey ? { 'Idempotency-Key': String(idempotencyKey) } : undefined
      );

      const fzrResult = await safeJsonFetch(`${FZR_BASE}/api/v2/topups/order`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          category_id: String(category_id || ''),
          offer_id: String(offer_id || ''),
          fields,
        }),
      });
      return NextResponse.json(fzrResult.data, { status: fzrResult.status || 502 });
    }

    const { order_id, player_id, zone_id, item_name, game_name, price } = body;

    const fazerResult = await safeJsonFetch(`${FZR_BASE}/api/v2/topups/order`, {
      method: 'POST',
      headers: getFzrHeaders(order_id ? { 'Idempotency-Key': `order_${order_id}` } : undefined),
      body: JSON.stringify({
        category_id: String(game_name || ''),
        offer_id: String(item_name || ''),
        fields: {
          additionalProp1: String(player_id || ''),
          ...(zone_id ? { additionalProp2: String(zone_id) } : {}),
        },
      }),
    });

    const fazerData = fazerResult.data || {};
    let statusMsg = '';
    let isSuccess = false;

    if (fazerResult.ok && (fazerData.ok || fazerData.success || fazerData.order)) {
      isSuccess = true;
      statusMsg = '✅ FazerCards တွင် အောင်မြင်စွာ ဝယ်ယူပြီးပါပြီ။ (Auto-Topup Success)';
      await supabase.from('orders').update({ status: 'success' }).eq('id', order_id);
    } else {
      statusMsg = `❌ ဝယ်ယူမှု ကျရှုံးပါသည်: ${fazerData.message || fazerData.error || 'Unknown Error'}`;
      await supabase.from('orders').update({ status: 'pending' }).eq('id', order_id);
    }

    const message = `
🆕 <b>Auto-Fill System Report</b> 🤖
━━━━━━━━━━━━━━━━━━
🎮 Game: ${game_name}
💎 Item: ${item_name}
💰 Price: ${price} Ks
🆔 ID: <code>${player_id}</code> ${zone_id ? `| Zone: <code>${zone_id}</code>` : ''}
🧾 Order ID: <code>${order_id}</code>
━━━━━━━━━━━━━━━━━━
📊 <b>Status:</b> ${statusMsg}
    `;

    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message, parse_mode: 'HTML' })
    });

    return NextResponse.json({
      success: isSuccess,
      message: isSuccess ? 'FazerCards သို့ အော်ဒါဝင်ပြီး Telegram သို့ Report ပို့ပြီးပါပြီ ✅' : statusMsg,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}