import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const FAZER_API_KEY = 'fc_b81b5a48bd470b2a29e6de1b';
const FZR_BASE = 'https://api.fzr.cards';

const supabaseUrl = 'https://admin.painggyishop.cyou/api/supabase';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlamZoc3V3YWptemlrbXVkbWNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA4NzUsImV4cCI6MjEwMzMzNjg3NX0.x3EVXbqCmrq0yiGlKI6GrWadKWU9TuXKs5F3w8uJNQA';
const supabase = createClient(supabaseUrl, supabaseKey);

type CategoryGroup = 'game' | 'voucher' | 'vpn';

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

function detectCategoryGroup(slug: string, title = ''): CategoryGroup {
  const s = `${slug} ${title}`.toLowerCase();
  if (
    s.includes('vpn') ||
    s.includes('express') ||
    s.includes('jumpjump') ||
    s.includes('nord') ||
    s.includes('surfshark') ||
    s.includes('capcut') ||
    s.includes('spotify') ||
    s.includes('youtube') ||
    s.includes('canva')
  ) {
    return 'vpn';
  }
  if (
    s.includes('gift') ||
    s.includes('voucher') ||
    s.includes('card') ||
    s.includes('itunes') ||
    s.includes('app_store') ||
    s.includes('app store') ||
    s.includes('google_play') ||
    s.includes('google play') ||
    s.includes('netflix') ||
    s.includes('roblox') ||
    s.includes('robux') ||
    s.includes('minecraft') ||
    s.includes('minecoin') ||
    s.includes('discord') ||
    s.includes('telegram') ||
    s.includes('smile') ||
    s.includes('steam') ||
    s.includes('razer') ||
    s.includes('psn') ||
    s.includes('playstation') ||
    s.includes('xbox')
  ) {
    return 'voucher';
  }
  return 'game';
}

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

  const idPlus = lower.match(/(\d+)_(\d+)_(diamonds?|crystals?|uc|stars?)/);
  if (idPlus) {
    const base = Number(idPlus[1]);
    const bonus = Number(idPlus[2]);
    const unit = idPlus[3].replace(/s$/, '');
    sigs.add(`${base + bonus}_${unit}`);
    sigs.add(`${base}_${unit}`);
  }

  const titlePlus = lower.match(/(\d+)\s*(?:diamonds?|crystals?|uc|stars?)?\s*\+\s*(\d+)/);
  if (titlePlus) {
    const base = Number(titlePlus[1]);
    const bonus = Number(titlePlus[2]);
    const unit = lower.includes('crystal') ? 'crystal' : lower.includes('uc') ? 'uc' : lower.includes('star') ? 'star' : 'diamond';
    sigs.add(`${base + bonus}_${unit}`);
    sigs.add(`${base}_${unit}`);
  }

  const singleNum = lower.match(/(\d+)\s*[_\s-]*(diamonds?|uc|stars?|robux|minecoins?|fc\s*points?|usd|idr|brl)/);
  if (singleNum) {
    const num = Number(singleNum[1]);
    const unit = singleNum[2].replace(/\s+/g, '').replace(/s$/, '');
    sigs.add(`${num}_${unit}`);
  }

  return Array.from(sigs);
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
  const BATCH_SIZE = 6;

  for (let i = 0; i < categories.length; i += BATCH_SIZE) {
    const batch = categories.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.all(
      batch.map(async (c: any) => {
        const cid = String(c.category_id || c.id || c.slug || c.code || '');
        const cname = String(c.title || c.name || cid);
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
          category_name: cname,
          offer_id: String(o.offer_id || o.id || ''),
          title: String(o.title || o.name || o.offer_id || ''),
          usd: parseUsdPrice(o),
        }));
      })
    );
    allOffers.push(...batchResults.flat());
    if (i + BATCH_SIZE < categories.length) {
      await new Promise((r) => setTimeout(r, 100));
    }
  }

  return allOffers;
}

export async function GET() {
  try {
    const { data: dbItems, error } = await supabase.from('game_prices').select('*');
    if (error) throw error;

    const configRow = (dbItems || []).find((r: any) => r.id === '__pricing_config__');
    const groupRow = (dbItems || []).find((r: any) => r.id === '__group_config__');
    let groupMap: Record<string, CategoryGroup> = {};
    if (groupRow?.bonus) {
      try {
        groupMap = JSON.parse(groupRow.bonus);
      } catch {}
    }

    const rate = Number(configRow?.price) > 0 ? Number(configRow.price) : 4460;
    const margin = configRow?.base_usd !== undefined && configRow?.base_usd !== null ? Number(configRow.base_usd) : 10;
    const autoImportAllFzr = String(configRow?.bonus || '').includes('auto_import_fzr');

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

    const dedupMap = new Map<string, any>();

    for (const item of dbItems || []) {
      if (item.id === '__pricing_config__' || item.id === '__group_config__') continue;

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
        if (matchedUsd && matchedUsd > 0) break;
      }

      const effectiveUsd = matchedUsd && matchedUsd > 0 ? matchedUsd : Number(item.base_usd) || 0;
      if (effectiveUsd > 0) {
        const costInMmk = effectiveUsd * rate;
        const newSellPrice = Math.ceil(costInMmk + costInMmk * (margin / 100));
        dedupMap.set(`${item.category}::${item.id}`, {
          id: item.id,
          category: item.category,
          name: item.name,
          bonus: item.bonus,
          base_usd: effectiveUsd,
          price: newSellPrice,
        });
      }
    }

    if (autoImportAllFzr) {
      liveOffers.forEach((o: any) => {
        const cid = String(o.category_id || '').trim();
        const oid = String(o.offer_id || o.id || '').trim();
        const usd = Number(o.usd || 0);
        if (!cid || !oid || usd <= 0) return;

        if (!groupMap[cid]) {
          groupMap[cid] = detectCategoryGroup(cid, String(o.category_name || ''));
        }

        const costInMmk = usd * rate;
        const newSellPrice = Math.ceil(costInMmk + costInMmk * (margin / 100));
        dedupMap.set(`${cid}::${oid}`, {
          id: oid,
          category: cid,
          name: String(o.title || o.name || oid),
          bonus: 'FZR Auto',
          base_usd: usd,
          price: newSellPrice,
        });
      });
    }

    dedupMap.set('__system__::__group_config__', {
      id: '__group_config__',
      category: '__system__',
      name: 'Category Group Mapping',
      bonus: JSON.stringify(groupMap),
      price: 0,
      base_usd: 0,
    });

    const updates = Array.from(dedupMap.values());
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