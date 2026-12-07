import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const FAZER_API_KEY = 'fc_b81b5a48bd470b2a29e6de1b';
const FZR_BASE = 'https://api.fzr.cards';

const supabaseUrl = 'https://admin.painggyishop.cyou/api/supabase';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlamZoc3V3YWptemlrbXVkbWNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA4NzUsImV4cCI6MjEwMzMzNjg3NX0.x3EVXbqCmrq0yiGlKI6GrWadKWU9TuXKs5F3w8uJNQA';
const supabase = createClient(supabaseUrl, supabaseKey);

function normalizeLabel(s: string) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

async function fetchAllFzrOffers() {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'Mozilla/5.0 (compatible; PaingGyiCron/1.0)',
    Authorization: `Bearer ${FAZER_API_KEY}`,
  };

  const catRes = await fetch(`${FZR_BASE}/api/v2/topups`, { headers, cache: 'no-store' });
  const catJson = await catRes.json();
  const categories = Array.isArray(catJson)
    ? catJson
    : catJson?.topups || catJson?.categories || catJson?.items || catJson?.data || [];

  const offRes = await fetch(`${FZR_BASE}/api/v2/topups/offers`, { headers, cache: 'no-store' });
  const offJson = await offRes.json();
  let offers: any[] = Array.isArray(offJson)
    ? offJson
    : offJson?.offers || offJson?.items || offJson?.data || [];

  if (offers.length === 0 && categories.length > 0) {
    const perCat = await Promise.all(
      categories.map(async (c: any) => {
        const cid = String(c.category_id || c.id || '');
        if (!cid) return [];
        const r = await fetch(
          `${FZR_BASE}/api/v2/topups/offers?category_id=${encodeURIComponent(cid)}`,
          { headers, cache: 'no-store' }
        );
        if (!r.ok) return [];
        const j = await r.json();
        const list = Array.isArray(j) ? j : j?.offers || j?.items || j?.data || [];
        return list.map((o: any) => ({ ...o, category_id: o.category_id || cid }));
      })
    );
    offers = perCat.flat();
  }

  return offers;
}

export async function GET() {
  try {
    const { data: dbItems, error } = await supabase.from('game_prices').select('*');
    if (error) throw error;
    if (!dbItems || dbItems.length === 0) {
      return NextResponse.json({ ok: false, message: 'No items in game_prices table yet' });
    }

    const configRow = dbItems.find((r: any) => r.id === '__pricing_config__');
    const rate = Number(configRow?.price) > 0 ? Number(configRow.price) : 4460;
    const margin = configRow?.base_usd !== undefined && configRow?.base_usd !== null ? Number(configRow.base_usd) : 10;

    const liveOffers = await fetchAllFzrOffers();
    if (!liveOffers || liveOffers.length === 0) {
      return NextResponse.json({ ok: false, message: 'No live offers returned from FazerCards' }, { status: 502 });
    }

    const byCatAndOffer = new Map<string, number>();
    const byOfferOnly = new Map<string, number>();
    const byCatAndName = new Map<string, number>();

    liveOffers.forEach((o: any) => {
      const cid = String(o.category_id || '').toLowerCase();
      const oid = String(o.offer_id || o.id || '').toLowerCase();
      const title = normalizeLabel(o.title || o.name || '');
      const usd = Number(o.price ?? o.usd_price ?? o.cost ?? o.amount_usd ?? 0);
      if (usd > 0) {
        if (cid && oid) byCatAndOffer.set(`${cid}::${oid}`, usd);
        if (oid && !byOfferOnly.has(oid)) byOfferOnly.set(oid, usd);
        if (cid && title) byCatAndName.set(`${cid}::${title}`, usd);
      }
    });

    const updates: any[] = [];
    for (const item of dbItems) {
      if (item.id === '__pricing_config__') continue;

      const cat = String(item.category || '').toLowerCase();
      const id = String(item.id || '').toLowerCase();
      const normName = normalizeLabel(item.name || '');

      const matchedUsd =
        byCatAndOffer.get(`${cat}::${id}`) ??
        byCatAndName.get(`${cat}::${normName}`) ??
        byOfferOnly.get(id);

      const effectiveUsd = matchedUsd && matchedUsd > 0 ? matchedUsd : Number(item.base_usd) || 0;
      if (effectiveUsd > 0) {
        const costInMmk = effectiveUsd * rate;
        const newSellPrice = Math.ceil(costInMmk + costInMmk * (margin / 100));
        updates.push({
          id: item.id,
          category: item.category,
          name: item.name,
          bonus: item.bonus,
          base_usd: effectiveUsd,
          price: newSellPrice,
        });
      }
    }

    if (updates.length > 0) {
      const { error: upsertErr } = await supabase.from('game_prices').upsert(updates);
      if (upsertErr) throw upsertErr;
    }

    return NextResponse.json({
      ok: true,
      updatedCount: updates.length,
      rateUsed: rate,
      marginUsed: margin,
      syncedAt: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}