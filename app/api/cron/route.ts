import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const FAZER_API_KEY = 'fc_b81b5a48bd470b2a29e6de1b';
const FZR_BASE = 'https://api.fzr.cards';

const supabaseUrl = 'https://admin.painggyishop.cyou/api/supabase';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlamZoc3V3YWptemlrbXVkbWNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA4NzUsImV4cCI6MjEwMzMzNjg3NX0.x3EVXbqCmrq0yiGlKI6GrWadKWU9TuXKs5F3w8uJNQA';
const supabase = createClient(supabaseUrl, supabaseKey);

const CATEGORY_ALIASES: Record<string, string[]> = {
  mobile_legends_global: ['mobile_legends_global', 'mobile_legends', 'mlbb_global'],
  mobile_legends_brazil: ['mobile_legends_brazil', 'mlbb_brazil', 'mlbb_br'],
  mobile_legends_philippines: ['mobile_legends_philippines', 'mlbb_philippines', 'mlbb_ph'],
  pubg_mobile_manual: ['pubg_mobile_manual', 'pubg_mobile', 'pubg_mobile_global', 'pubg'],
  ucPack: ['ucpack', 'pubg_mobile_uc_pack', 'pubg_uc_pack', 'pubg_mobile'],
  telegram: ['telegram', 'telegram_stars', 'telegram_premium'],
  magic_chess_gogo_global: ['magic_chess_gogo_global', 'magic_chess_go_go', 'magic_chess'],
  genshin_impact_global: ['genshin_impact_global', 'genshin_impact'],
  genshin_impact_login: ['genshin_impact_login', 'genshin_impact'],
  smileCoin: ['smilecoin', 'smile_coin', 'smile_one'],
};

function normalizeLabel(s: string) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

function getPackageSignature(name: string) {
  const lower = String(name || '').toLowerCase();
  if (lower.includes('weekly') && lower.includes('pass')) {
    const mult = lower.match(/x\s*(\d+)/);
    return mult ? `weekly_pass_${mult[1]}` : 'weekly_pass';
  }
  if (lower.includes('twilight') && lower.includes('pass')) return 'twilight_pass';
  if (lower.includes('weekly') && lower.includes('card')) return 'weekly_card';

  const plusMatch = lower.match(/(\d+)\s*\+\s*(\d+)/);
  if (plusMatch) {
    const total = Number(plusMatch[1]) + Number(plusMatch[2]);
    if (lower.includes('diamond')) return `${total}_diamonds`;
    if (lower.includes('crystal')) return `${total}_crystals`;
    return `${total}_qty`;
  }

  const singleNum = lower.match(/^(\d+)\s*(diamonds?|uc|stars?|robux|minecoins?|fc\s*points?|usd|idr)/);
  if (singleNum) {
    const num = Number(singleNum[1]);
    const unit = singleNum[2].replace(/\s+/g, '').replace(/s$/, '');
    return `${num}_${unit}`;
  }

  return normalizeLabel(name);
}

function parseUsdPrice(o: any): number {
  const candidates = [
    o?.price,
    o?.price_usd,
    o?.usd_price,
    o?.reseller_price,
    o?.sell_price,
    o?.final_price,
    o?.user_price,
    o?.usd,
    o?.cost,
    o?.amount,
    o?.unit_price,
    o?.rate,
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

  const allOffers: any[] = [];
  const BATCH_SIZE = 4;

  for (let i = 0; i < categories.length; i += BATCH_SIZE) {
    const batch = categories.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.all(
      batch.map(async (c: any) => {
        const cid = String(c.category_id || c.id || c.slug || c.code || '');
        if (!cid) return [];
        const r = await fetch(
          `${FZR_BASE}/api/v2/topups/offers?category_id=${encodeURIComponent(cid)}`,
          { headers, cache: 'no-store' }
        );
        if (!r.ok) return [];
        const j = await r.json();
        const list = Array.isArray(j) ? j : j?.offers || j?.items || j?.data || [];
        return list.map((o: any) => ({
          ...o,
          category_id: String(o.category_id || cid),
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

  return allOffers;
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
    const byCatAndName = new Map<string, number>();
    const byCatAndSig = new Map<string, number>();

    liveOffers.forEach((o: any) => {
      const cid = String(o.category_id || '').toLowerCase();
      const oid = String(o.offer_id || o.id || '').toLowerCase();
      const title = normalizeLabel(o.title || o.name || '');
      const sig = getPackageSignature(o.title || o.name || '');
      const usd = Number(o.usd || parseUsdPrice(o) || 0);
      if (usd > 0 && cid) {
        if (oid) byCatAndOffer.set(`${cid}::${oid}`, usd);
        if (title) byCatAndName.set(`${cid}::${title}`, usd);
        if (sig && !byCatAndSig.has(`${cid}::${sig}`)) byCatAndSig.set(`${cid}::${sig}`, usd);
      }
    });

    const updates: any[] = [];
    for (const item of dbItems) {
      if (item.id === '__pricing_config__') continue;

      const catRaw = String(item.category || '');
      const catCandidates = CATEGORY_ALIASES[catRaw] || [catRaw.toLowerCase()];
      const id = String(item.id || '').toLowerCase();
      const normName = normalizeLabel(item.name || '');
      const sig = getPackageSignature(item.name || '');

      let matchedUsd: number | undefined;
      for (const c of catCandidates) {
        matchedUsd =
          byCatAndOffer.get(`${c}::${id}`) ??
          byCatAndName.get(`${c}::${normName}`) ??
          byCatAndSig.get(`${c}::${sig}`);
        if (matchedUsd && matchedUsd > 0) break;
      }

      if (matchedUsd && matchedUsd > 0) {
        const costInMmk = matchedUsd * rate;
        const newSellPrice = Math.ceil(costInMmk + costInMmk * (margin / 100));
        updates.push({
          id: item.id,
          category: item.category,
          name: item.name,
          bonus: item.bonus,
          base_usd: matchedUsd,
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