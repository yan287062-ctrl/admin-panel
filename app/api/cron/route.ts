import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const FAZER_API_KEY = 'fc_b81b5a48bd470b2a29e6de1b';
const FZR_BASE = 'https://api.fzr.cards';

const supabaseUrl = 'https://admin.painggyishop.cyou/api/supabase';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlamZoc3V3YWptemlrbXVkbWNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA4NzUsImV4cCI6MjEwMzMzNjg3NX0.x3EVXbqCmrq0yiGlKI6GrWadKWU9TuXKs5F3w8uJNQA';
const supabase = createClient(supabaseUrl, supabaseKey);

const CATEGORY_ALIASES: Record<string, string[]> = {
  mobile_legends_global: ['mobile_legends_global', 'mobile_legends', 'mlbb_global', 'mlbb'],
  mobile_legends_brazil: ['mobile_legends_brazil', 'mlbb_brazil', 'mlbb_br'],
  mobile_legends_philippines: ['mobile_legends_philippines', 'mlbb_philippines', 'mlbb_ph'],
  pubg_mobile_manual: ['pubg_mobile_manual', 'pubg_mobile', 'pubg_mobile_global', 'pubg'],
  ucPack: ['ucpack', 'pubg_mobile_uc_pack', 'pubg_uc_pack', 'pubg_mobile'],
  telegram: ['telegram', 'telegram_stars', 'telegram_premium'],
  magic_chess_gogo_global: ['magic_chess_gogo_global', 'magic_chess_go_go', 'magic_chess'],
  genshin_impact_global: ['genshin_impact_global', 'genshin_impact'],
  genshin_impact_login: ['genshin_impact_login', 'genshin_impact'],
  smileCoin: ['smilecoin', 'smile_coin', 'smile_one'],
  roblox_global: ['roblox_global', 'roblox'],
  roblox_id: ['roblox_id', 'roblox_indonesia'],
  roblox_robux_us: ['roblox_robux_us', 'roblox_us'],
  discord_global: ['discord_global', 'discord'],
  app_store_itunes_us: ['app_store_itunes_us', 'app_store_us', 'itunes_us'],
  netflix_us: ['netflix_us', 'netflix'],
  minecraft_minecoins: ['minecraft_minecoins', 'minecraft'],
};

function normalizeLabel(s: string) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

function getPackageSignatures(text: string): string[] {
  const lower = String(text || '').toLowerCase().trim();
  const sigs = new Set<string>();
  if (!lower) return [];

  sigs.add(normalizeLabel(lower));

  if (lower.includes('weekly') && (lower.includes('pass') || lower.includes('diamond_pass'))) {
    const mult = lower.match(/x\s*(\d+)/);
    sigs.add(mult ? `weekly_pass_${mult[1]}` : 'weekly_pass');
  }
  if (lower.includes('twilight') && lower.includes('pass')) sigs.add('twilight_pass');
  if (lower.includes('weekly') && lower.includes('card')) sigs.add('weekly_card');

  // e.g. "50_5_diamonds_first_top_up_bonus" or "78_8_diamonds"
  const idPlus = lower.match(/^(\d+)_(\d+)_(diamonds?|crystals?|uc|stars?)/);
  if (idPlus) {
    const total = Number(idPlus[1]) + Number(idPlus[2]);
    const unit = idPlus[3].replace(/s$/, '');
    sigs.add(`${total}_${unit}`);
  }

  // e.g. "50 + 5 Diamonds" or "50 Diamonds + 5 Bonus"
  const titlePlus = lower.match(/(\d+)\s*(?:diamonds?|crystals?|uc|stars?)?\s*\+\s*(\d+)/);
  if (titlePlus) {
    const total = Number(titlePlus[1]) + Number(titlePlus[2]);
    if (lower.includes('diamond')) sigs.add(`${total}_diamond`);
    else if (lower.includes('crystal')) sigs.add(`${total}_crystal`);
    else sigs.add(`${total}_diamond`);
  }

  // e.g. "55 Diamonds", "60 UC", "100 Stars"
  const singleNum = lower.match(/^(\d+)\s*[_\s-]*(diamonds?|uc|stars?|robux|minecoins?|fc\s*points?|usd|idr)/);
  if (singleNum) {
    const num = Number(singleNum[1]);
    const unit = singleNum[2].replace(/\s+/g, '').replace(/s$/, '');
    sigs.add(`${num}_${unit}`);
  }

  return Array.from(sigs);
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
    const byCatAndSig = new Map<string, number>();

    liveOffers.forEach((o: any) => {
      const cid = String(o.category_id || '').toLowerCase();
      const oid = String(o.offer_id || o.id || '').toLowerCase();
      const usd = Number(o.usd || parseUsdPrice(o) || 0);
      if (usd > 0 && cid) {
        if (oid) byCatAndOffer.set(`${cid}::${oid}`, usd);
        const allSigs = new Set([
          ...getPackageSignatures(o.title || o.name || ''),
          ...getPackageSignatures(oid),
        ]);
        allSigs.forEach((sig) => {
          if (sig && !byCatAndSig.has(`${cid}::${sig}`)) {
            byCatAndSig.set(`${cid}::${sig}`, usd);
          }
        });
      }
    });

    const updates: any[] = [];
    for (const item of dbItems) {
      if (item.id === '__pricing_config__') continue;

      const catRaw = String(item.category || '');
      const catCandidates = CATEGORY_ALIASES[catRaw] || [catRaw.toLowerCase()];
      const id = String(item.id || '').toLowerCase();
      const itemSigs = getPackageSignatures(item.name || '');

      let matchedUsd: number | undefined;
      for (const c of catCandidates) {
        matchedUsd = byCatAndOffer.get(`${c}::${id}`);
        if (!matchedUsd) {
          for (const sig of itemSigs) {
            matchedUsd = byCatAndSig.get(`${c}::${sig}`);
            if (matchedUsd) break;
          }
        }
        // ±2 diamond tolerance (e.g. 343 vs 344, 514 vs 516, 705 vs 706)
        if (!matchedUsd) {
          const dm = (item.name || '').toLowerCase().match(/^(\d+)\s*diamonds?/);
          if (dm) {
            const n = Number(dm[1]);
            for (const delta of [1, -1, 2, -2]) {
              matchedUsd = byCatAndSig.get(`${c}::${n + delta}_diamond`);
              if (matchedUsd) break;
            }
          }
        }
        // Weekly Pass x N multiplier
        if (!matchedUsd) {
          const wpMult = (item.name || '').toLowerCase().match(/weekly\s*pass\s*x\s*(\d+)/);
          if (wpMult) {
            const singleWp = byCatAndSig.get(`${c}::weekly_pass`);
            if (singleWp && singleWp > 0) {
              matchedUsd = Number((singleWp * Number(wpMult[1])).toFixed(4));
            }
          }
        }
        if (matchedUsd && matchedUsd > 0) break;
      }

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