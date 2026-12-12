'use client';

import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { savePricesToDb } from './actions/supabase';

const supabaseUrl = 'https://admin.painggyishop.cyou/api/supabase';
const supabaseKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlamZoc3V3YWptemlrbXVkbWNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA4NzUsImV4cCI6MjEwMzMzNjg3NX0.x3EVXbqCmrq0yiGlKI6GrWadKWU9TuXKs5F3w8uJNQA';
const supabase = createClient(supabaseUrl, supabaseKey);

type CategoryGroup = 'game' | 'voucher' | 'vpn';
type AdminTab =
  | 'dashboard'
  | 'orders'
  | 'wallet'
  | 'users'
  | 'mapping'
  | 'calculator'
  | 'announcements'
  | 'jcplay'
  | 'fzr';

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

function stripCategoryPrefix(cat: string, id: string): string {
  const cleanId = String(id || '').trim();
  const prefix = `${cat}__`;
  if (cleanId.startsWith(prefix)) return cleanId.slice(prefix.length);
  return cleanId;
}

const initialGamePrices: Record<string, any[]> = {
  mobile_legends_global: [],
  mobile_legends_brazil: [],
  mobile_legends_philippines: [],
  mobile_legends_indonesia: [],
  mobile_legends_malaysia: [],
  mobile_legends_singapore: [],
  mobile_legends_ru: [],
  mobile_legends_turkey: [],
  mobile_legends_united_states: [],
  mobile_legends_special: [],
  mobile_legends_exclusive: [],
  magic_chess_gogo_global: [],
  magic_chess_gogo_id: [],
  magic_chess_gogo_my: [],
  magic_chess_gogo_ru: [],
  pubg_mobile_reserve: [
    { id: '60_uc', name: '60 UC', price: 4816, bonus: 'FZR Auto', base_usd: 0.86 },
    { id: '325_uc', name: '325 UC', price: 24173, bonus: 'FZR Auto', base_usd: 4.26 },
    { id: '660_uc', name: '660 UC', price: 48344, bonus: 'FZR Auto', base_usd: 8.43 },
    { id: '1800_uc', name: '1800 UC', price: 118000, bonus: 'FZR Auto', base_usd: 20.78 },
    { id: '3850_uc', name: '3850 UC', price: 238000, bonus: 'FZR Auto', base_usd: 41.94 },
    { id: '8100_uc', name: '8100 UC', price: 472000, bonus: 'FZR Auto', base_usd: 83.3 },
  ],
  pubg_mobile_auto: [
    { id: 'first_purchase_pack', name: 'First Purchase Pack', price: 4800, bonus: 'FZR Auto', base_usd: 0.82 },
    { id: 'prime_1_month', name: 'Prime (1 Month)', price: 4800, bonus: 'FZR Auto', base_usd: 0.82 },
  ],
  telegram: [
    { id: 'tg_1', name: '50 Stars', price: 3552, bonus: 'No bonus', base_usd: 0.75 },
    { id: 'tg_2', name: '75 Stars', price: 5306, bonus: 'No bonus', base_usd: 1.13 },
    { id: 'tg_3', name: '100 Stars', price: 7058, bonus: 'No bonus', base_usd: 1.5 },
    { id: 'tg_4', name: '150 Stars', price: 10587, bonus: 'No bonus', base_usd: 2.25 },
    { id: 'tg_5', name: '250 Stars', price: 17645, bonus: 'No bonus', base_usd: 3.75 },
    { id: 'tg_6', name: '350 Stars', price: 24703, bonus: 'No bonus', base_usd: 5.25 },
    { id: 'tg_7', name: '500 Stars', price: 35291, bonus: 'No bonus', base_usd: 7.5 },
    { id: 'tg_8', name: '750 Stars', price: 52936, bonus: 'No bonus', base_usd: 11.25 },
    { id: 'tg_9', name: '1K Stars', price: 70582, bonus: 'No bonus', base_usd: 15.0 },
    { id: 'tg_10', name: '1.5K Stars', price: 105873, bonus: 'No bonus', base_usd: 22.5 },
    { id: 'tg_11', name: '2.5K Stars', price: 176454, bonus: 'No bonus', base_usd: 37.5 },
    { id: 'tg_12', name: '5K Stars', price: 352908, bonus: 'No bonus', base_usd: 75.0 },
    { id: 'tg_13', name: '10K Stars', price: 705816, bonus: 'No bonus', base_usd: 150.0 },
    { id: 'tg_14', name: '3 months premium', price: 56420, bonus: 'No bonus', base_usd: 12.0 },
    { id: 'tg_15', name: '6 months premium', price: 75241, bonus: 'No bonus', base_usd: 22.0 },
    { id: 'tg_16', name: '12 months premium', price: 136412, bonus: 'No bonus', base_usd: 40.0 },
  ],
  app_store_itunes_us: [
    { id: 'itunes_6_usd', offer_id: '6_usd', name: '6 USD', price: 33402, bonus: 'FZR Auto', base_usd: 7.0691 },
    { id: 'itunes_8_usd', offer_id: '8_usd', name: '8 USD', price: 48432, bonus: 'FZR Auto', base_usd: 10.25 },
    { id: 'itunes_15_usd', offer_id: '15_usd', name: '15 USD', price: 96863, bonus: 'FZR Auto', base_usd: 20.5 },
    { id: 'itunes_30_usd', offer_id: '30_usd', name: '30 USD', price: 203412, bonus: 'FZR Auto', base_usd: 43.05 },
    { id: 'itunes_50_usd', offer_id: '50_usd', name: '50 USD', price: 382607, bonus: 'FZR Auto', base_usd: 80.975 },
    { id: 'itunes_100_usd', offer_id: '100_usd', name: '100 USD', price: 702254, bonus: 'FZR Auto', base_usd: 148.625 },
  ],
  netflix_us: [
    { id: '15_usd', name: '15 USD', price: 68985, bonus: 'FZR Auto', base_usd: 14.6 },
    { id: '20_usd', name: '20 USD', price: 88830, bonus: 'FZR Auto', base_usd: 18.8 },
    { id: '25_usd', name: '25 USD', price: 112692, bonus: 'FZR Auto', base_usd: 23.85 },
    { id: '30_usd', name: '30 USD', price: 134663, bonus: 'FZR Auto', base_usd: 28.5 },
    { id: '50_usd', name: '50 USD', price: 229635, bonus: 'FZR Auto', base_usd: 48.6 },
    { id: '100_usd', name: '100 USD', price: 453600, bonus: 'FZR Auto', base_usd: 96.0 },
  ],
  roblox_global: [
    { id: '50_robux', name: '50 Robux', price: 2779, bonus: 'FZR Auto', base_usd: 0.588 },
    { id: '100_robux', name: '100 Robux', price: 5207, bonus: 'FZR Auto', base_usd: 1.102 },
    { id: '800_robux', name: '800 Robux', price: 42617, bonus: 'FZR Auto', base_usd: 9.0193 },
    { id: '1000_robux', name: '1000 Robux', price: 44472, bonus: 'FZR Auto', base_usd: 9.412 },
    { id: '2000_robux', name: '2000 Robux', price: 89719, bonus: 'FZR Auto', base_usd: 18.988 },
    { id: '4500_robux', name: '4500 Robux', price: 226014, bonus: 'FZR Auto', base_usd: 47.8336 },
    { id: '10000_robux', name: '10000 Robux', price: 441788, bonus: 'FZR Auto', base_usd: 93.5 },
  ],
  roblox_id: [
    { id: '50000_idr', name: '50000 IDR', price: 11827, bonus: 'FZR Auto', base_usd: 2.5029 },
    { id: '100000_idr', name: '100000 IDR', price: 24269, bonus: 'FZR Auto', base_usd: 5.1362 },
    { id: '300000_idr', name: '300000 IDR', price: 75875, bonus: 'FZR Auto', base_usd: 16.0581 },
    { id: '500000_idr', name: '500000 IDR', price: 124939, bonus: 'FZR Auto', base_usd: 26.4421 },
  ],
  roblox_robux_us: [
    { id: 'roblox_robux_us__50_robux', offer_id: '50_robux', name: '50 Robux', price: 2779, bonus: 'FZR Auto', base_usd: 0.588 },
    { id: 'roblox_robux_us__100_robux', offer_id: '100_robux', name: '100 Robux', price: 5207, bonus: 'FZR Auto', base_usd: 1.102 },
    { id: '275_robux', name: '270 Robux', price: 11827, bonus: 'FZR Auto', base_usd: 2.5029 },
    { id: 'roblox_robux_us__1000_robux', offer_id: '1000_robux', name: '1000 Robux', price: 43943, bonus: 'FZR Auto', base_usd: 9.3 },
    { id: 'roblox_robux_us__2500_robux', offer_id: '2500_robux', name: '2500 Robux', price: 104083, bonus: 'FZR Auto', base_usd: 22.0281 },
    { id: 'roblox_robux_us__11000_robux', offer_id: '11000_robux', name: '11000 Robux', price: 436874, bonus: 'FZR Auto', base_usd: 92.46 },
  ],
  minecraft_minecoins: [
    { id: '330_minecoins', name: '330 Minecoins', price: 19467, bonus: 'FZR Auto', base_usd: 4.12 },
    { id: '1720_minecoins', name: '1720 Minecoins', price: 38745, bonus: 'FZR Auto', base_usd: 8.2 },
    { id: '3500_minecoins', name: '3500 Minecoins', price: 76120, bonus: 'FZR Auto', base_usd: 16.1099 },
    { id: '8800_minecoins', name: '8800 Minecoins', price: 228619, bonus: 'FZR Auto', base_usd: 48.3849 },
  ],
  discord_global: [
    { id: 'discord_basic_1_month_subscription', name: 'Discord Basic: 1 Month', price: 20672, bonus: 'FZR Auto', base_usd: 4.375 },
    { id: 'discord_nitro_1_month_subscription', name: 'Discord Nitro: 1 Month', price: 41996, bonus: 'FZR Auto', base_usd: 8.888 },
    { id: 'discord_nitro_12_months_subscription', name: 'Discord Nitro: 12 Months', price: 413438, bonus: 'FZR Auto', base_usd: 87.5 },
  ],
  heartopia: [],
  eafc_mobile_id: [],
  eafc_mobile_my: [],
  eafc_mobile_sg: [],
  eafc_mobile_kh: [],
  genshin_impact_login: [],
  genshin_impact_global: [],
  capcut: [],
  smileCoin: [
    { id: 'smile_1', name: 'Brl 300', price: 25800, bonus: 'No bonus', base_usd: 5.54 },
    { id: 'smile_2', name: 'Brl 1000', price: 83800, bonus: 'No bonus', base_usd: 18.02 },
    { id: 'smile_3', name: 'Brl 5000', price: 419000, bonus: 'No bonus', base_usd: 90.1 },
  ],
  aniimo: [
    { id: 'an1', name: '60 Stars', price: 3900, bonus: 'No bonus', base_usd: 0.83 },
    { id: 'an2', name: '300 Stars', price: 23000, bonus: 'No bonus', base_usd: 4.94 },
    { id: 'an3', name: '980 Stars', price: 67100, bonus: 'No bonus', base_usd: 14.43 },
    { id: 'an4', name: '1980 Stars', price: 134100, bonus: 'No bonus', base_usd: 28.83 },
    { id: 'an5', name: '3280 Stars', price: 227400, bonus: 'No bonus', base_usd: 48.9 },
    { id: 'an6', name: '6480 Stars', price: 439000, bonus: 'No bonus', base_usd: 94.4 },
  ],
  spotify: [
    { id: 'sp1', name: '1m - Individual', price: 8500, bonus: 'Individual Plan', base_usd: 1.82 },
    { id: 'sp2', name: '3m - Individual', price: 33000, bonus: 'Individual Plan', base_usd: 7.09 },
    { id: 'sp3', name: '6m - Individual', price: 52000, bonus: 'Individual Plan', base_usd: 11.18 },
    { id: 'sp4', name: '12m - Individual', price: 78000, bonus: 'Individual Plan', base_usd: 16.77 },
    { id: 'sp5', name: '2m - Family', price: 12000, bonus: 'Family plan', base_usd: 2.58 },
    { id: 'sp6', name: '3m - Family', price: 16000, bonus: 'Family plan', base_usd: 3.44 },
    { id: 'sp7', name: '6m - Family', price: 29000, bonus: 'Family plan', base_usd: 6.23 },
    { id: 'sp8', name: '1yr - Family', price: 50000, bonus: 'Family plan', base_usd: 10.75 },
  ],
  jumpjump: [
    { id: 'jv1', name: '1 Month - 1 Device (Share)', price: 10000, bonus: 'Share', base_usd: 2.15 },
    { id: 'jv2', name: '1 Month - 1 Device (Own)', price: 14500, bonus: 'Own', base_usd: 3.11 },
    { id: 'jv3', name: '1 Month - 2 Device (Own)', price: 19000, bonus: 'Own', base_usd: 4.08 },
    { id: 'jv4', name: '6 Month - 2 Device (Own)', price: 95000, bonus: 'Own', base_usd: 20.43 },
    { id: 'jv5', name: '12 Month - 2 Device (Own)', price: 123000, bonus: 'Own', base_usd: 26.45 },
  ],
  expressvpn: [
    { id: 'ev1', name: '1 Month - 1 Device', price: 2000, bonus: '1 Device', base_usd: 0.43 },
    { id: 'ev2', name: '1 Month - 12 Device', price: 12000, bonus: '12 Device', base_usd: 2.58 },
  ],
};

const CATEGORY_ALIASES: Record<string, string[]> = {
  mobile_legends_global: ['mobile_legends_global', 'mobile_legends', 'mlbb_global', 'mlbb'],
  mobile_legends_brazil: ['mobile_legends_brazil', 'mlbb_brazil', 'mlbb_br'],
  mobile_legends_philippines: ['mobile_legends_philippines', 'mlbb_philippines', 'mlbb_ph'],
  pubg_mobile_reserve: ['pubg_mobile_reserve', 'pubg_mobile_auto', 'pubg_mobile_manual', 'pubg_mobile'],
  pubg_mobile_auto: ['pubg_mobile_auto', 'pubg_mobile', 'ucpack'],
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
  eafc_mobile_id: ['eafc_mobile_id', 'eafc_id'],
  eafc_mobile_my: ['eafc_mobile_my', 'eafc_my'],
  eafc_mobile_sg: ['eafc_mobile_sg'],
  eafc_mobile_kh: ['eafc_mobile_kh'],
  heartopia: ['heartopia'],
  capcut: ['capcut'],
  aniimo: ['aniimo'],
};

const getGameLogo = (gameName: string) => {
  const name = gameName?.toLowerCase() || '';
  if (name.includes('mobile legends') || name.includes('mlbb') || name.includes('mob')) return '/mlbb.png';
  if (name.includes('magic chess') || name.includes('mcgg') || name.includes('mag')) return '/mcgg.png';
  if (name.includes('pubg') || name.includes('uc')) return '/pubg.png';
  if (name.includes('telegram') || name.includes('tel')) return '/telegram.png';
  if (name.includes('heartopia')) return '/heartopia.png';
  if (name.includes('smile') || name.includes('brl') || name.includes('smi')) return '/smile_coin.png';
  if (name.includes('eafc') || name.includes('fifa')) return '/eafc.jpg';
  if (name.includes('genshin')) return '/genshin.jpg';
  if (name.includes('capcut')) return '/capcut.jpg';
  if (name.includes('discord')) return '/discord.jpg';
  if (name.includes('app store') || name.includes('itunes')) return '/appstore.jpg';
  if (name.includes('netflix')) return '/netflix-us.jpg';
  if (name.includes('roblox') || name.includes('robux')) return '/roblox.jpg';
  if (name.includes('minecraft')) return '/minecraft.jpg';
  return '/default-game.png';
};

// ==================== PRO DARK SAAS DESIGN TOKENS ====================
const panelCard =
  'bg-[#101624] border border-slate-800/90 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]';
const subCard =
  'bg-[#0B101C] border border-slate-800/80 rounded-xl';
const highlightCard =
  'bg-gradient-to-br from-[#131C31] via-[#101624] to-[#0D1A2B] border border-sky-500/30 rounded-2xl shadow-[0_8px_30px_rgba(14,165,233,0.12)]';
const uiInput =
  'bg-[#090D16] border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all';
const primaryBtn =
  'bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-sky-900/25 transition-all active:scale-[0.98] disabled:opacity-50';
const secondaryBtn =
  'bg-slate-800/80 hover:bg-slate-700/90 text-slate-200 border border-slate-700/80 font-semibold rounded-xl transition-all';

function getStatusPillStyle(status: string) {
  const s = String(status || '').toLowerCase();
  if (s === 'done' || s === 'success') return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
  if (s === 'pending') return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
  if (s === 'approved') return 'bg-sky-500/15 text-sky-300 border-sky-500/30';
  if (s === 'refunded') return 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30';
  return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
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

  const brlPrefix = lower.match(/brl\s*[_\s-]*(\d+)/);
  if (brlPrefix) {
    sigs.add(`${Number(brlPrefix[1])}_brl`);
  }

  return Array.from(sigs);
}

function formatCategoryDisplayName(slug: string) {
  return String(slug || '')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  const [orders, setOrders] = useState<any[]>([]);
  const [walletTopups, setWalletTopups] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [gamePrices, setGamePrices] = useState<Record<string, any[]>>(initialGamePrices);
  const [categoryGroups, setCategoryGroups] = useState<Record<string, CategoryGroup>>({});
  const [priceGroupFilter, setPriceGroupFilter] = useState<'all' | CategoryGroup>('all');
  const [dynamicCategoryNames, setDynamicCategoryNames] = useState<Record<string, string>>({});
  const [priceCategorySearch, setPriceCategorySearch] = useState('');
  const [liveSyncedKeys, setLiveSyncedKeys] = useState<Record<string, boolean>>({});
  const [fzrAllOffersCache, setFzrAllOffersCache] = useState<any[]>([]);
  const [fzrInspectCategory, setFzrInspectCategory] = useState('mobile_legends_global');
  const [manualFzrOfferLinks, setManualFzrOfferLinks] = useState<Record<string, string>>({});
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Lightbox & User Wallet Adjust Modals
  const [slipPreviewUrl, setSlipPreviewUrl] = useState<string | null>(null);
  const [adjustUser, setAdjustUser] = useState<{ email: string; balance: number } | null>(null);
  const [adjustAmount, setAdjustAmount] = useState('');
  const [isAdjustingWallet, setIsAdjustingWallet] = useState(false);

  // JCPlay Admin Control States
  const [jcSelectedProduct, setJcSelectedProduct] = useState('smileonecode');
  const [jcProducts, setJcProducts] = useState<any[]>([]);
  const [jcBalanceUsd, setJcBalanceUsd] = useState<number | null>(null);
  const [jcRateMmk, setJcRateMmk] = useState(4500);
  const [jcProfitPct, setJcProfitPct] = useState(3);
  const [jcLoadingPrices, setJcLoadingPrices] = useState(false);
  const [jcSelectedPkgId, setJcSelectedPkgId] = useState('');
  const [jcAccountInfo, setJcAccountInfo] = useState('Admin Direct Order');
  const [jcOrdering, setJcOrdering] = useState(false);
  const [jcIssuedCodes, setJcIssuedCodes] = useState<string[]>([]);
  const [jcCopied, setJcCopied] = useState(false);
  const [jcLastOrderId, setJcLastOrderId] = useState('');
  const [jcQueryOrderId, setJcQueryOrderId] = useState('');
  const [jcQueryResult, setJcQueryResult] = useState<any>(null);
  const [jcStatusMsg, setJcStatusMsg] = useState('');

  // FazerCards Auto Top-up States (Admin Panel Only)
  const [fzrBalanceUsd, setFzrBalanceUsd] = useState<number | null>(null);
  const [fzrCategories, setFzrCategories] = useState<any[]>([]);
  const [fzrCategoryId, setFzrCategoryId] = useState('');
  const [fzrOffers, setFzrOffers] = useState<any[]>([]);
  const [fzrOfferId, setFzrOfferId] = useState('');
  const [fzrField1, setFzrField1] = useState('');
  const [fzrField2, setFzrField2] = useState('');
  const [fzrField3, setFzrField3] = useState('');
  const [fzrLoadingCatalog, setFzrLoadingCatalog] = useState(false);
  const [fzrOrdering, setFzrOrdering] = useState(false);
  const [fzrOrderResult, setFzrOrderResult] = useState<any>(null);
  const [fzrQueryOrderId, setFzrQueryOrderId] = useState('');
  const [fzrQueryResult, setFzrQueryResult] = useState<any>(null);
  const [fzrStatusMsg, setFzrStatusMsg] = useState('');

  const [bulkRate, setBulkRate] = useState(4460);
  const [bulkMargin, setBulkMargin] = useState(10);
  const [isSyncingFzrPrices, setIsSyncingFzrPrices] = useState(false);
  const [isImportingAllFzr, setIsImportingAllFzr] = useState(false);
  const [autoImportFzrEnabled, setAutoImportFzrEnabled] = useState(false);
  const [priceSyncNotice, setPriceSyncNotice] = useState('');
  const [priceSyncDebug, setPriceSyncDebug] = useState('');

  const [calcRate, setCalcRate] = useState(4460);
  const [calcUsd, setCalcUsd] = useState('');
  const [calcSell, setCalcSell] = useState('');

  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [orderPage, setOrderPage] = useState(1);
  const [walletSearch, setWalletSearch] = useState('');
  const [walletStatusFilter, setWalletStatusFilter] = useState('all');
  const [walletPage, setWalletPage] = useState(1);
  const [userSearch, setUserSearch] = useState('');
  const [userPage, setUserPage] = useState(1);
  const itemsPerPage = 10;

  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annType, setAnnType] = useState('promo');
  const [isSendingAnn, setIsSendingAnn] = useState(false);

  const [stats, setStats] = useState({
    todaySales: 0,
    monthSales: 0,
    totalSales: 0,
    pendingOrders: 0,
    pendingWallets: 0,
    totalWalletAmount: 0,
    topGame: 'N/A',
    completionRate: 0,
    doneOrdersCount: 0,
    totalOrdersCount: 0,
  });

  useEffect(() => {
    try {
      const savedLinks = localStorage.getItem('painggyi_fzr_manual_links');
      if (savedLinks) setManualFzrOfferLinks(JSON.parse(savedLinks));
    } catch {}
  }, []);

  const getGroupForCategory = (catKey: string, overrideMap?: Record<string, CategoryGroup>): CategoryGroup => {
    const map = overrideMap || categoryGroups;
    return map[catKey] || detectCategoryGroup(catKey, dynamicCategoryNames[catKey] || '');
  };

  // Collision-proof payload builder: prefixes colliding multi-server IDs as `${cat}__${offerId}`
  const buildDedupedItemsPayload = (
    pricesObj: Record<string, any[]>,
    enableAutoImport = autoImportFzrEnabled,
    groupsObj = categoryGroups
  ) => {
    const fullGroupMap: Record<string, CategoryGroup> = { ...groupsObj };
    const idUsageCount = new Map<string, number>();

    Object.entries(pricesObj).forEach(([cat, items]) => {
      if (!fullGroupMap[cat]) {
        fullGroupMap[cat] = detectCategoryGroup(cat, dynamicCategoryNames[cat] || '');
      }
      const seenInCat = new Set<string>();
      (items as any[]).forEach((item) => {
        if (!item?.id) return;
        const baseId = stripCategoryPrefix(cat, String(item.id));
        if (!seenInCat.has(baseId)) {
          seenInCat.add(baseId);
          idUsageCount.set(baseId, (idUsageCount.get(baseId) || 0) + 1);
        }
      });
    });

    const dedup = new Map<string, any>();
    dedup.set('__system__::__pricing_config__', {
      id: '__pricing_config__',
      category: '__system__',
      name: 'Daily Auto Sync Rate & Margin',
      bonus: enableAutoImport ? 'auto_sync_enabled,auto_import_fzr' : 'auto_sync_enabled',
      price: Number(bulkRate) || 4460,
      base_usd: Number(bulkMargin) || 0,
    });

    dedup.set('__system__::__group_config__', {
      id: '__group_config__',
      category: '__system__',
      name: 'Category Group Mapping',
      bonus: JSON.stringify(fullGroupMap),
      price: 0,
      base_usd: 0,
    });

    Object.entries(pricesObj).forEach(([cat, items]) => {
      (items as any[]).forEach((item) => {
        if (!cat || !item?.id) return;
        const rawId = stripCategoryPrefix(cat, String(item.id));
        const rawOfferId = String(item.offer_id || rawId).trim();
        const needsScope = (idUsageCount.get(rawId) || 0) > 1 || String(item.id).includes('__');
        const finalId = needsScope ? `${cat}__${rawOfferId}` : String(item.id);

        dedup.set(`${cat}::${finalId}`, {
          id: finalId,
          offer_id: rawOfferId,
          category: String(cat),
          name: String(item.name || rawOfferId),
          bonus: String(item.bonus || 'No bonus'),
          price: Number(item.price) || 0,
          base_usd: Number(item.base_usd) || 0,
        });
      });
    });

    return Array.from(dedup.values());
  };

  const fetchRealPrices = async () => {
    try {
      const { data } = await supabase.from('game_prices').select('*');
      if (data && data.length > 0) {
        const updatedPrices: Record<string, any[]> = JSON.parse(JSON.stringify(initialGamePrices));
        const nextLiveMap: Record<string, boolean> = {};
        let loadedGroups: Record<string, CategoryGroup> = {};

        data.forEach((dbItem: any) => {
          if (dbItem.id === '__pricing_config__') {
            if (Number(dbItem.price) > 0) setBulkRate(Number(dbItem.price));
            if (dbItem.base_usd !== undefined && dbItem.base_usd !== null) setBulkMargin(Number(dbItem.base_usd));
            if (String(dbItem.bonus || '').includes('auto_import_fzr')) {
              setAutoImportFzrEnabled(true);
            }
            return;
          }

          if (dbItem.id === '__group_config__') {
            try {
              loadedGroups = JSON.parse(String(dbItem.bonus || '{}'));
            } catch {}
            return;
          }

          const cat = String(dbItem.category || '').trim();
          if (!cat || cat === '__system__') return;

          if (!updatedPrices[cat]) {
            updatedPrices[cat] = [];
          }

          const rawDbOffer = String(dbItem.offer_id || stripCategoryPrefix(cat, String(dbItem.id)));
          const index = updatedPrices[cat].findIndex(
            (i: any) =>
              String(i.id) === String(dbItem.id) ||
              stripCategoryPrefix(cat, String(i.id)) === rawDbOffer
          );

          if (index !== -1) {
            updatedPrices[cat][index].id = dbItem.id;
            updatedPrices[cat][index].offer_id = rawDbOffer;
            updatedPrices[cat][index].price = dbItem.price;
            if (dbItem.name) updatedPrices[cat][index].name = dbItem.name;
            if (dbItem.bonus) updatedPrices[cat][index].bonus = dbItem.bonus;
            if (dbItem.base_usd && dbItem.base_usd > 0) {
              updatedPrices[cat][index].base_usd = dbItem.base_usd;
            }
          } else {
            updatedPrices[cat].push({
              id: dbItem.id,
              offer_id: rawDbOffer,
              name: dbItem.name || rawDbOffer,
              price: Number(dbItem.price) || 0,
              bonus: dbItem.bonus || 'FZR Auto',
              base_usd: Number(dbItem.base_usd) || 0,
            });
          }

          if (String(dbItem.bonus || '') === 'FZR Auto') {
            nextLiveMap[`${cat}::${dbItem.id}`] = true;
          }
        });

        setGamePrices(updatedPrices);
        setCategoryGroups(loadedGroups);
        setLiveSyncedKeys((prev) => ({ ...prev, ...nextLiveMap }));
      }
    } catch (err) {
      console.log('Fetch Error:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (data) {
        setOrders(data);
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

        let tSales = 0,
          mSales = 0,
          allSales = 0,
          pCount = 0,
          dCount = 0;
        const gameCounts: Record<string, number> = {};

        data.forEach((order) => {
          const orderDate = new Date(order.created_at).getTime();
          if (order.status === 'pending') pCount++;
          else if (order.status === 'done' || order.status === 'success') {
            dCount++;
            const price = Number(order.price) || 0;
            allSales += price;
            if (orderDate >= startOfToday) tSales += price;
            if (orderDate >= startOfMonth) mSales += price;
            const gameName = order.game_name || 'Unknown';
            gameCounts[gameName] = (gameCounts[gameName] || 0) + 1;
          }
        });

        let popularGame = 'N/A',
          maxSells = 0;
        Object.entries(gameCounts).forEach(([name, count]) => {
          if (count > maxSells) {
            maxSells = count;
            popularGame = name;
          }
        });

        const rate = data.length > 0 ? Math.round((dCount / data.length) * 100) : 0;
        setStats((prev) => ({
          ...prev,
          todaySales: tSales,
          monthSales: mSales,
          totalSales: allSales,
          pendingOrders: pCount,
          topGame: popularGame,
          completionRate: rate,
          doneOrdersCount: dCount,
          totalOrdersCount: data.length,
        }));
      }
    } catch (err) {
      console.log('Order Fetch Error:', err);
    }
  };

  const fetchWalletTopups = async () => {
    try {
      const { data } = await supabase.from('wallet_history').select('*').order('created_at', { ascending: false });
      if (data) {
        setWalletTopups(data);
        const totalWallet = data
          .filter((topup) => topup.status === 'done')
          .reduce((sum, topup) => sum + (Number(topup.amount) || 0), 0);
        const pendingWallets = data.filter((topup) => topup.status === 'pending').length;
        setStats((prev) => ({ ...prev, totalWalletAmount: totalWallet, pendingWallets }));
      }
    } catch (err) {
      console.log('Wallet Fetch Error:', err);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await supabase.from('users_wallet').select('*').order('balance', { ascending: false });
      if (data) setUsersList(data);
    } catch (err) {
      console.log('Users Fetch Error:', err);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchOrders();
      fetchWalletTopups();
      fetchRealPrices();
      fetchUsers();
    }
  }, [isLoggedIn]);

  const approveOrderForBot = async (order: any) => {
    try {
      await supabase.from('orders').update({ status: 'approved' }).eq('id', order.id);
      fetchOrders();
      alert('⏳ Bot သို့ အော်ဒါပို့နေပါသည်... ကျေးဇူးပြု၍ ခေတ္တစောင့်ပါ။');

      const response = await fetch('/api/autofill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: order.id,
          player_id: order.player_id,
          zone_id: order.zone_id,
          item_name: order.item_name,
          game_name: order.game_name,
          price: order.price,
        }),
      });

      const result = await response.json();
      if (result.success) {
        alert('✅ ' + result.message);
      } else {
        alert('❌ Bot Error: ' + result.message);
        await supabase.from('orders').update({ status: 'pending' }).eq('id', order.id);
      }
      fetchOrders();
    } catch (err: any) {
      alert('Error triggering bot: ' + err.message);
      await supabase.from('orders').update({ status: 'pending' }).eq('id', order.id);
      fetchOrders();
    }
  };

  const markAsDone = async (id: string) => {
    await supabase.from('orders').update({ status: 'done' }).eq('id', id);
    fetchOrders();
  };

  const deleteOrder = async (id: string) => {
    if (window.confirm('သေချာပြီလား? အော်ဒါကို ဖျက်ပစ်ပါမည်။')) {
      await supabase.from('orders').delete().eq('id', id);
      fetchOrders();
    }
  };

  const refundOrder = async (order: any) => {
    if (!order.user_email) return alert('ဒီအော်ဒါက Email မပါတဲ့အတွက် Wallet ထဲ ငွေပြန်အမ်းလို့ မရပါ။');
    if (window.confirm(`အော်ဒါကို Cancel လုပ်ပြီး ${order.user_email} ရဲ့ Wallet သို့ ငွေ ${order.price} Ks ပြန်အမ်းမည်မှာ သေချာပါသလား?`)) {
      try {
        await supabase.from('orders').update({ status: 'refunded' }).eq('id', order.id);
        const { data: walletData } = await supabase.from('users_wallet').select('balance').eq('email', order.user_email).single();
        let newBalance = Number(order.price) || 0;
        if (walletData) {
          newBalance += Number(walletData.balance);
          await supabase.from('users_wallet').update({ balance: newBalance }).eq('email', order.user_email);
        } else {
          await supabase.from('users_wallet').insert([{ email: order.user_email, balance: newBalance }]);
        }
        alert('✅ ငွေပြန်အမ်းခြင်း (Refund) အောင်မြင်ပါသည်!');
        fetchOrders();
        fetchUsers();
      } catch (err: any) {
        alert('Error refunding: ' + err.message);
      }
    }
  };

  const approveWalletTopup = async (id: string, email: string, amount: number) => {
    if (!window.confirm(`Email အကောင့် ${email} သို့ ငွေ ${amount} Ks ဖြည့်သွင်းပေးမည်မှာ သေချာပါသလား?`)) return;
    try {
      const { data: walletData } = await supabase.from('users_wallet').select('balance').eq('email', email).single();
      let newBalance = Number(amount);
      if (walletData) {
        newBalance += Number(walletData.balance);
        await supabase.from('users_wallet').update({ balance: newBalance }).eq('email', email);
      } else {
        await supabase.from('users_wallet').insert([{ email: email, balance: newBalance }]);
      }
      await supabase.from('wallet_history').update({ status: 'done' }).eq('id', id);
      fetchWalletTopups();
      fetchUsers();
      alert('✅ Wallet သို့ ငွေဖြည့်သွင်းခြင်း အောင်မြင်ပါသည်!');
    } catch (err: any) {
      alert('Error approving wallet: ' + err.message);
    }
  };

  const deleteWalletTopup = async (id: string) => {
    if (window.confirm('သေချာပြီလား? ငွေဖြည့်မှတ်တမ်းကို ဖျက်ပစ်ပါမည်။')) {
      await supabase.from('wallet_history').delete().eq('id', id);
      fetchWalletTopups();
    }
  };

  const handleManualWalletAdjust = async (mode: 'add' | 'sub') => {
    if (!adjustUser) return;
    const amt = Number(adjustAmount);
    if (!amt || amt <= 0) return alert('ငွေပမာဏ မှန်ကန်စွာ ထည့်ပါ။');
    setIsAdjustingWallet(true);
    try {
      const nextBal =
        mode === 'add' ? Number(adjustUser.balance) + amt : Math.max(0, Number(adjustUser.balance) - amt);
      const { error } = await supabase
        .from('users_wallet')
        .update({ balance: nextBal })
        .eq('email', adjustUser.email);
      if (error) throw error;
      setAdjustUser(null);
      setAdjustAmount('');
      fetchUsers();
    } catch (err: any) {
      alert('Wallet Update Error: ' + err.message);
    } finally {
      setIsAdjustingWallet(false);
    }
  };

  const downloadCSV = (data: any[], filename: string) => {
    if (data.length === 0) return alert('ထုတ်ယူစရာ ဒေတာမရှိပါ။');
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map((obj) => Object.values(obj).map((val) => `"${val}"`).join(',')).join('\n');
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      (o.user_email || '').toLowerCase().includes(orderSearch.toLowerCase()) ||
      (o.player_id || '').toLowerCase().includes(orderSearch.toLowerCase()) ||
      (o.item_name || '').toLowerCase().includes(orderSearch.toLowerCase()) ||
      (o.game_name || '').toLowerCase().includes(orderSearch.toLowerCase());
    const matchStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    return matchSearch && matchStatus;
  });
  const paginatedOrders = filteredOrders.slice((orderPage - 1) * itemsPerPage, orderPage * itemsPerPage);
  const totalOrderPages = Math.ceil(filteredOrders.length / itemsPerPage);

  const filteredWalletTopups = walletTopups.filter((w) => {
    const matchSearch = (w.email || '').toLowerCase().includes(walletSearch.toLowerCase());
    const matchStatus = walletStatusFilter === 'all' || w.status === walletStatusFilter;
    return matchSearch && matchStatus;
  });
  const paginatedWallet = filteredWalletTopups.slice((walletPage - 1) * itemsPerPage, walletPage * itemsPerPage);
  const totalWalletPages = Math.ceil(filteredWalletTopups.length / itemsPerPage);

  const filteredUsers = usersList.filter((u) => (u.email || '').toLowerCase().includes(userSearch.toLowerCase()));
  const paginatedUsers = filteredUsers.slice((userPage - 1) * itemsPerPage, userPage * itemsPerPage);
  const totalUserPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const applyBulkPricing = () => {
    if (
      window.confirm(
        `Rate: ${bulkRate} Ks\nProfit: ${bulkMargin}%\nBase USD ဖြည့်ထားသော Item များအားလုံး ဈေးနှုန်း Auto ပြောင်းလဲမည်မှာ သေချာပါသလား?`
      )
    ) {
      const updatedPrices = { ...gamePrices };
      let changedCount = 0;
      Object.keys(updatedPrices).forEach((cat) => {
        updatedPrices[cat] = updatedPrices[cat].map((item) => {
          if (item.base_usd && item.base_usd > 0) {
            const costInMmk = item.base_usd * bulkRate;
            const finalPrice = Math.ceil(costInMmk + costInMmk * (bulkMargin / 100));
            changedCount++;
            return { ...item, price: finalPrice };
          }
          return item;
        });
      });
      setGamePrices(updatedPrices);
      alert(`✅ ပစ္စည်း ${changedCount} ခု၏ ဈေးနှုန်းများကို Auto တွက်ချက်ပြီးပါပြီ။ 'Save All Changes' ကို ဆက်နှိပ်ပါ။`);
    }
  };

  // Import All FazerCards Categories & Offers with Collision-Proof Scoped IDs
  const importAllFzrItems = async () => {
    setIsImportingAllFzr(true);
    setPriceSyncNotice('');
    setPriceSyncDebug('');
    try {
      const res = await fetch('/api?action=all_offers');
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'FazerCards offers ဆွဲယူ၍ မရပါ');
      }

      const liveOffers: any[] = data.offers || [];
      if (liveOffers.length === 0) {
        throw new Error('FazerCards API မှ Offer list မရရှိပါ');
      }

      setFzrAllOffersCache(liveOffers);

      const updatedPrices: Record<string, any[]> = JSON.parse(JSON.stringify(gamePrices));
      const nextLiveMap: Record<string, boolean> = { ...liveSyncedKeys };
      const nextCatNames: Record<string, string> = { ...dynamicCategoryNames };
      const nextGroups: Record<string, CategoryGroup> = { ...categoryGroups };
      const importedCategories = new Set<string>();
      let importedCount = 0;

      liveOffers.forEach((o: any) => {
        const cid = String(o.category_id || '').trim();
        const oid = String(o.offer_id || o.id || '').trim();
        const title = String(o.title || o.name || oid).trim();
        const cname = String(o.category_name || cid).trim();
        const usd = Number(o.usd ?? o.price ?? 0);
        if (!cid || !oid || usd <= 0) return;

        importedCategories.add(cid);
        nextCatNames[cid] = cname;
        if (!nextGroups[cid]) {
          nextGroups[cid] = detectCategoryGroup(cid, cname);
        }

        if (!updatedPrices[cid]) {
          updatedPrices[cid] = [];
        }

        const costInMmk = usd * bulkRate;
        const sellMmk = Math.ceil(costInMmk + costInMmk * (bulkMargin / 100));
        const scopedId = `${cid}__${oid}`;

        const existingIdx = updatedPrices[cid].findIndex(
          (it: any) =>
            String(it.id) === oid ||
            String(it.id) === scopedId ||
            String(it.offer_id || '') === oid
        );

        if (existingIdx !== -1) {
          updatedPrices[cid][existingIdx] = {
            ...updatedPrices[cid][existingIdx],
            id: scopedId,
            offer_id: oid,
            name: title,
            base_usd: usd,
            price: sellMmk,
            bonus: 'FZR Auto',
          };
        } else {
          updatedPrices[cid].push({
            id: scopedId,
            offer_id: oid,
            name: title,
            price: sellMmk,
            bonus: 'FZR Auto',
            base_usd: usd,
          });
        }

        nextLiveMap[`${cid}::${scopedId}`] = true;
        importedCount++;
      });

      setGamePrices(updatedPrices);
      setDynamicCategoryNames(nextCatNames);
      setCategoryGroups(nextGroups);
      setLiveSyncedKeys(nextLiveMap);
      setAutoImportFzrEnabled(true);

      const allItems = buildDedupedItemsPayload(updatedPrices, true, nextGroups);
      const saveRes = await savePricesToDb(allItems);
      if (!saveRes.success) throw new Error(saveRes.error);

      setPriceSyncNotice(
        `✅ FazerCards မှ Category ${importedCategories.size} ခုနှင့် Item ${importedCount} ခုလုံးကို Server ID မထပ်ဘဲ Games / Vouchers / VPN အလိုက် Save လုပ်ပြီးပါပြီ!`
      );
    } catch (err: any) {
      setPriceSyncDebug('❌ Import Error: ' + err.message);
    } finally {
      setIsImportingAllFzr(false);
    }
  };

  const syncLiveFzrPricesNow = async () => {
    setIsSyncingFzrPrices(true);
    setPriceSyncNotice('');
    setPriceSyncDebug('');
    try {
      const res = await fetch('/api?action=all_offers');
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'FazerCards offers ဆွဲယူ၍ မရပါ');
      }

      const liveOffers: any[] = data.offers || [];
      setFzrAllOffersCache(liveOffers);

      const byCatAndOffer = new Map<string, number>();
      const byCatAndSig = new Map<string, number>();

      liveOffers.forEach((o: any) => {
        const cid = String(o.category_id || '').toLowerCase();
        const oid = String(o.offer_id || o.id || '').toLowerCase();
        const usd = Number(o.usd ?? o.price ?? o.price_usd ?? o.usd_price ?? 0);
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

      const updatedPrices = JSON.parse(JSON.stringify(gamePrices));
      const nextLiveMap: Record<string, boolean> = {};
      let matchedCount = 0;

      Object.keys(updatedPrices).forEach((catKey) => {
        const catCandidates = CATEGORY_ALIASES[catKey] || [catKey.toLowerCase()];
        updatedPrices[catKey] = updatedPrices[catKey].map((item: any) => {
          const itemKey = `${catKey}::${item.id}`;
          const manualLinkedKey = manualFzrOfferLinks[itemKey];
          const idLower = stripCategoryPrefix(catKey, String(item.offer_id || item.id || '')).toLowerCase();
          const itemSigs = getPackageSignatures(item.name || '');

          let liveUsd: number | undefined;
          if (manualLinkedKey) {
            liveUsd = byCatAndOffer.get(manualLinkedKey.toLowerCase());
          }
          if (!liveUsd) {
            for (const c of catCandidates) {
              liveUsd = byCatAndOffer.get(`${c}::${idLower}`);
              if (!liveUsd) {
                for (const sig of itemSigs) {
                  liveUsd = byCatAndSig.get(`${c}::${sig}`);
                  if (liveUsd) break;
                }
              }
              if (!liveUsd) {
                const dm = (item.name || '').toLowerCase().match(/(\d+)\s*diamonds?/);
                if (dm) {
                  const n = Number(dm[1]);
                  for (const delta of [1, -1, 2, -2]) {
                    liveUsd = byCatAndSig.get(`${c}::${n + delta}_diamond`);
                    if (liveUsd) break;
                  }
                }
              }
              if (liveUsd && liveUsd > 0) break;
            }
          }

          if (liveUsd && liveUsd > 0) {
            matchedCount++;
            nextLiveMap[itemKey] = true;
            const costInMmk = liveUsd * bulkRate;
            const finalPrice = Math.ceil(costInMmk + costInMmk * (bulkMargin / 100));
            return { ...item, base_usd: liveUsd, price: finalPrice };
          }

          const fallbackUsd = Number(item.base_usd) || 0;
          if (fallbackUsd > 0) {
            const costInMmk = fallbackUsd * bulkRate;
            const finalPrice = Math.ceil(costInMmk + costInMmk * (bulkMargin / 100));
            return { ...item, price: finalPrice };
          }
          return item;
        });
      });

      if (matchedCount === 0) {
        setPriceSyncDebug(
          `⚠️ FZR API Response: Categories=${data.categoriesCount ?? 0}, Offers=${liveOffers.length}, Sample=${JSON.stringify(
            data.sampleOffer || {}
          )}`
        );
        return;
      }

      setGamePrices(updatedPrices);
      setLiveSyncedKeys(nextLiveMap);

      const allItems = buildDedupedItemsPayload(updatedPrices);
      const saveRes = await savePricesToDb(allItems);
      if (!saveRes.success) throw new Error(saveRes.error);

      setPriceSyncNotice(
        `✅ FazerCards မှ Live Item ${matchedCount} ခု၏ ယနေ့ USD ဈေးအမှန်များ ဆွဲယူပြီး Rate ${bulkRate} Ks / Profit ${bulkMargin}% ဖြင့် Save လုပ်ပြီးပါပြီ!`
      );
    } catch (err: any) {
      setPriceSyncDebug('❌ Sync Error: ' + err.message);
    } finally {
      setIsSyncingFzrPrices(false);
    }
  };

  const handleLinkFzrOfferToItem = (categoryKey: string, itemId: string, compositeKey: string) => {
    const itemKey = `${categoryKey}::${itemId}`;
    const updatedLinks = { ...manualFzrOfferLinks };
    if (!compositeKey) {
      delete updatedLinks[itemKey];
    } else {
      updatedLinks[itemKey] = compositeKey;
    }
    setManualFzrOfferLinks(updatedLinks);
    try {
      localStorage.setItem('painggyi_fzr_manual_links', JSON.stringify(updatedLinks));
    } catch {}

    const matchedOffer = fzrAllOffersCache.find(
      (o) => `${String(o.category_id).toLowerCase()}::${String(o.offer_id).toLowerCase()}` === compositeKey.toLowerCase()
    );
    if (matchedOffer && Number(matchedOffer.usd) > 0) {
      const usd = Number(matchedOffer.usd);
      const finalPrice = Math.ceil(usd * bulkRate + usd * bulkRate * (bulkMargin / 100));
      setGamePrices((prev) => ({
        ...prev,
        [categoryKey]: prev[categoryKey].map((it) =>
          it.id === itemId ? { ...it, base_usd: usd, price: finalPrice } : it
        ),
      }));
      setLiveSyncedKeys((prev) => ({ ...prev, [itemKey]: true }));
    }
  };

  const handleSavePrices = async () => {
    setIsSaving(true);
    const allItems = buildDedupedItemsPayload(gamePrices);
    try {
      const result = await savePricesToDb(allItems);
      if (!result.success) throw new Error(result.error);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error: any) {
      alert('Error saving: ' + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePriceChange = (category: string, id: string, newPrice: string, field: 'price' | 'base_usd') => {
    let sanitizedPrice = newPrice.replace(/[^0-9.]/g, '');
    if (sanitizedPrice.length > 1 && sanitizedPrice.startsWith('0') && !sanitizedPrice.startsWith('0.')) {
      sanitizedPrice = sanitizedPrice.replace(/^0+/, '');
    }
    setGamePrices((prev) => ({
      ...prev,
      [category]: (prev[category] || []).map((item) => {
        if (item.id !== id) return item;
        if (field === 'base_usd') {
          const usdVal = Number(sanitizedPrice) || 0;
          const autoMmk = usdVal > 0 ? Math.ceil(usdVal * bulkRate + usdVal * bulkRate * (bulkMargin / 100)) : item.price;
          return { ...item, base_usd: sanitizedPrice, price: autoMmk };
        }
        return { ...item, [field]: sanitizedPrice };
      }),
    }));
  };

  const handleSendAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annMessage) return alert('ခေါင်းစဉ်နှင့် စာသား ထည့်ပါ။');
    setIsSendingAnn(true);
    try {
      const { error } = await supabase.from('announcements').insert([{ title: annTitle, message: annMessage, type: annType }]);
      if (error) throw error;
      alert('✅ ကြေငြာချက် ပေးပို့ပြီးပါပြီ!');
      setAnnTitle('');
      setAnnMessage('');
    } catch (err: any) {
      alert('Error: ' + err.message);
    } finally {
      setIsSendingAnn(false);
    }
  };

  // JCPlay APIs
  const fetchJcplayData = async (productCode = jcSelectedProduct) => {
    setJcLoadingPrices(true);
    setJcStatusMsg('');
    try {
      const res = await fetch(`https://painggyishop.cyou/api/jcplay/prices?product=${encodeURIComponent(productCode)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setJcStatusMsg(data.error || 'JCPlay Live data ဆွဲယူ၍ မရပါ။');
        return;
      }
      const points = Number(data?.pointsRes?.data?.smile_points ?? data?.pointsRes?.smile_points ?? 0);
      setJcBalanceUsd(points);

      const list = data?.listRes?.data?.product || [];
      setJcProducts(list);
      if (list.length > 0) {
        setJcSelectedPkgId(String(list[0].id));
      } else {
        setJcSelectedPkgId('');
      }
    } catch (err: any) {
      setJcStatusMsg('Error: ' + err.message);
    } finally {
      setJcLoadingPrices(false);
    }
  };

  const handleJcplayDirectOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jcSelectedPkgId) return alert('Package တစ်ခု ရွေးချယ်ပါ။');
    const chosen = jcProducts.find((p) => String(p.id) === String(jcSelectedPkgId));
    if (!chosen) return;

    setJcOrdering(true);
    setJcIssuedCodes([]);
    setJcStatusMsg('');
    try {
      const costUsd = Number(chosen.price || 0);
      const sellMmk = Math.ceil((costUsd * jcRateMmk * (1 + jcProfitPct / 100)) / 100) * 100;

      const res = await fetch('https://painggyishop.cyou/api/jcplay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: 'admin@painggyishop.cyou',
          accountInfo: jcAccountInfo || 'Admin Direct Order',
          product: jcSelectedProduct,
          productid: String(chosen.id),
          itemName: `${chosen.spu} (${jcSelectedProduct})`,
          sellPriceMmk: sellMmk,
          qty: 1,
          adminDirect: true,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setJcStatusMsg('❌ ' + (data.error || 'Order မအောင်မြင်ပါ'));
        return;
      }
      setJcIssuedCodes(data.codes || []);
      const oid = String(data.orderId || data.requestId || data.raw?.data?.order_id || '');
      if (oid) {
        setJcLastOrderId(oid);
        setJcQueryOrderId(oid);
      }
      setJcStatusMsg('✅ JCPlay Order အောင်မြင်ပါပြီ!');
      fetchJcplayData(jcSelectedProduct);
    } catch (err: any) {
      setJcStatusMsg('❌ Error: ' + err.message);
    } finally {
      setJcOrdering(false);
    }
  };

  const handleJcplayQueryOrder = async () => {
    if (!jcQueryOrderId.trim()) return;
    setJcStatusMsg('Order စစ်ဆေးနေပါသည်...');
    try {
      const res = await fetch('https://painggyishop.cyou/api/jcplay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'query',
          orderId: jcQueryOrderId.trim(),
        }),
      });
      const data = await res.json();
      setJcQueryResult(data);
      setJcStatusMsg(data.ok ? '✅ Order Status ရရှိပါပြီ။' : '❌ Query မအောင်မြင်ပါ။');
    } catch (err: any) {
      setJcStatusMsg('❌ Error: ' + err.message);
    }
  };

  // FazerCards APIs
  const fetchFzrBalance = async () => {
    try {
      const res = await fetch('/api?action=balance');
      const data = await res.json();
      if (res.ok && data?.ok !== false) {
        const rawBal =
          data?.balance ??
          data?.data?.balance ??
          data?.data?.usd_balance ??
          data?.data?.usd ??
          data?.usd ??
          data?.credit;
        if (rawBal !== undefined && rawBal !== null && !Number.isNaN(Number(rawBal))) {
          setFzrBalanceUsd(Number(rawBal));
        }
      }
    } catch {}
  };

  const fetchFzrOffers = async (catId: string) => {
    if (!catId) {
      setFzrOffers([]);
      setFzrOfferId('');
      return;
    }
    setFzrLoadingCatalog(true);
    setFzrStatusMsg('');
    try {
      const res = await fetch(`/api?action=offers&category_id=${encodeURIComponent(catId)}`);
      const data = await res.json();
      if (!res.ok || data?.ok === false) {
        setFzrOffers([]);
        setFzrOfferId('');
        return;
      }
      const list = Array.isArray(data) ? data : data?.data || data?.offers || [];
      setFzrOffers(list);
      if (list.length > 0) {
        setFzrOfferId(String(list[0].offer_id || list[0].id || ''));
      } else {
        setFzrOfferId('');
      }
    } catch {
      setFzrOffers([]);
      setFzrOfferId('');
    } finally {
      setFzrLoadingCatalog(false);
    }
  };

  const fetchFzrCatalog = async () => {
    setFzrLoadingCatalog(true);
    setFzrStatusMsg('');
    await fetchFzrBalance();
    try {
      const res = await fetch('/api?action=categories');
      const data = await res.json();
      if (!res.ok || data?.ok === false) {
        setFzrCategories([]);
        setFzrStatusMsg(
          'ℹ️ Categories endpoint မရှိပါ — category_id နဲ့ offer_id ကို ကိုယ်တိုင်ရိုက်ထည့်ပြီး Order တင်နိုင်ပါတယ်။'
        );
        return;
      }
      const cats = Array.isArray(data) ? data : data?.data || data?.categories || [];
      setFzrCategories(cats);
      const firstCatId = fzrCategoryId || cats[0]?.category_id || cats[0]?.id || '';
      if (firstCatId) {
        setFzrCategoryId(String(firstCatId));
        await fetchFzrOffers(String(firstCatId));
      }
    } catch (err: any) {
      setFzrStatusMsg('❌ Catalog Error: ' + err.message);
    } finally {
      setFzrLoadingCatalog(false);
    }
  };

  const handleFzrAutoOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fzrCategoryId.trim() || !fzrOfferId.trim()) {
      return alert('category_id နဲ့ offer_id ထည့်ပါ / ရွေးပါ။');
    }
    setFzrOrdering(true);
    setFzrOrderResult(null);
    setFzrStatusMsg('');

    const fieldsPayload: Record<string, string> = {};
    if (fzrField1.trim()) fieldsPayload.additionalProp1 = fzrField1.trim();
    if (fzrField2.trim()) fieldsPayload.additionalProp2 = fzrField2.trim();
    if (fzrField3.trim()) fieldsPayload.additionalProp3 = fzrField3.trim();

    const idempotencyKey =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `fzr_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

    try {
      const res = await fetch('/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'fzr_admin',
          action: 'order',
          idempotencyKey,
          category_id: fzrCategoryId.trim(),
          offer_id: fzrOfferId.trim(),
          fields: fieldsPayload,
        }),
      });
      const data = await res.json();
      setFzrOrderResult(data);
      const oid = String(data?.order?.id || data?.order_id || data?.id || data?.data?.id || '');
      if (oid) setFzrQueryOrderId(oid);
      setFzrStatusMsg(data?.ok !== false && res.ok ? '✅ FazerCards Order ပို့ပြီးပါပြီ!' : '❌ FazerCards Order Error');
      fetchFzrBalance();
    } catch (err: any) {
      setFzrStatusMsg('❌ Error: ' + err.message);
    } finally {
      setFzrOrdering(false);
    }
  };

  const handleFzrQueryOrder = async () => {
    if (!fzrQueryOrderId.trim()) return;
    setFzrStatusMsg('FazerCards Order စစ်ဆေးနေပါသည်...');
    try {
      const res = await fetch(`/api?action=order&orderId=${encodeURIComponent(fzrQueryOrderId.trim())}`);
      const data = await res.json();
      setFzrQueryResult(data);
      setFzrStatusMsg(res.ok ? '✅ Order Status ရရှိပါပြီ။' : '❌ Query မအောင်မြင်ပါ။');
    } catch (err: any) {
      setFzrStatusMsg('❌ Error: ' + err.message);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'painggyi123') setIsLoggedIn(true);
    else alert('Invalid login!');
  };

  const categoryNames: Record<string, string> = {
    mobile_legends_global: 'Mobile Legends (Global)',
    mobile_legends_brazil: 'Mobile Legends (BR)',
    mobile_legends_philippines: 'Mobile Legends (PH)',
    mobile_legends_indonesia: 'Mobile Legends (ID)',
    mobile_legends_malaysia: 'Mobile Legends (MY)',
    mobile_legends_singapore: 'Mobile Legends (SG)',
    mobile_legends_ru: 'Mobile Legends (RU)',
    mobile_legends_turkey: 'Mobile Legends (TR)',
    mobile_legends_united_states: 'Mobile Legends (US)',
    mobile_legends_special: 'Mobile Legends (Special)',
    mobile_legends_exclusive: 'Mobile Legends (Exclusive)',
    magic_chess_gogo_global: 'Magic Chess Go Go (Global)',
    magic_chess_gogo_id: 'Magic Chess Go Go (ID)',
    magic_chess_gogo_my: 'Magic Chess Go Go (MY)',
    magic_chess_gogo_ru: 'Magic Chess Go Go (RU)',
    pubg_mobile_reserve: 'PUBG Mobile UC',
    pubg_mobile_auto: 'PUBG UC Packs (Auto)',
    telegram: 'Telegram Premium',
    genshin_impact_global: 'Genshin Impact (Global)',
    genshin_impact_login: 'Genshin Impact (Login)',
    heartopia: 'Heartopia',
    eafc_mobile_id: 'EAFC Mobile (ID)',
    eafc_mobile_my: 'EAFC Mobile (MY)',
    eafc_mobile_sg: 'EAFC Mobile (SG)',
    eafc_mobile_kh: 'EAFC Mobile (KH)',
    capcut: 'CapCut',
    discord_global: 'Discord (Global)',
    app_store_itunes_us: 'App Store & iTunes (US)',
    netflix_us: 'Netflix (US)',
    roblox_global: 'Roblox (Global)',
    roblox_id: 'Roblox (ID)',
    roblox_robux_us: 'Roblox Robux (US)',
    minecraft_minecoins: 'Minecraft (Minecoins)',
    smileCoin: 'Smile Coin',
    aniimo: 'Aniimo',
    spotify: 'Spotify Premium',
    jumpjump: 'Jump Jump VPN',
    expressvpn: 'Express VPN',
    ...dynamicCategoryNames,
  };

  const uniqueFzrCategories = Array.from(
    new Map(fzrAllOffersCache.map((o) => [String(o.category_id), String(o.category_name || o.category_id)])).entries()
  );

  const filteredPriceEntries = Object.entries(gamePrices).filter(([catKey, items]) => {
    const grp = getGroupForCategory(catKey);
    if (priceGroupFilter !== 'all' && grp !== priceGroupFilter) return false;
    const q = priceCategorySearch.trim().toLowerCase();
    if (!q) return true;
    const catTitle = (categoryNames[catKey] || formatCategoryDisplayName(catKey)).toLowerCase();
    return (
      catKey.toLowerCase().includes(q) ||
      catTitle.includes(q) ||
      (items as any[]).some((it) => String(it.name || '').toLowerCase().includes(q))
    );
  });

  const switchTab = (tab: AdminTab) => {
    setActiveTab(tab);
    if (tab === 'orders') setOrderPage(1);
    if (tab === 'wallet') setWalletPage(1);
    if (tab === 'users') setUserPage(1);
    if (tab === 'jcplay') fetchJcplayData();
    if (tab === 'fzr') fetchFzrCatalog();
  };

  const navSections: {
    title: string;
    items: { id: AdminTab; label: string; icon: string; badge?: number | string; badgeTone?: string }[];
  }[] = [
    {
      title: 'Overview',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        {
          id: 'orders',
          label: 'Orders',
          icon: '🧾',
          badge: stats.pendingOrders > 0 ? stats.pendingOrders : undefined,
          badgeTone: 'bg-amber-400 text-slate-950',
        },
        {
          id: 'wallet',
          label: 'Wallet Topups',
          icon: '💳',
          badge: stats.pendingWallets > 0 ? stats.pendingWallets : undefined,
          badgeTone: 'bg-sky-400 text-slate-950',
        },
        {
          id: 'users',
          label: 'Users',
          icon: '👥',
          badge: usersList.length,
          badgeTone: 'bg-slate-800 text-slate-300 border border-slate-700',
        },
      ],
    },
    {
      title: 'Catalog & Tools',
      items: [
        { id: 'mapping', label: 'Prices & Sync', icon: '🏷️' },
        { id: 'calculator', label: 'Profit Calculator', icon: '🧮' },
        { id: 'announcements', label: 'Broadcast', icon: '📢' },
      ],
    },
    {
      title: 'API Controls',
      items: [
        { id: 'jcplay', label: 'JCPlay Auto', icon: '🎟️', badge: 'LIVE', badgeTone: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' },
        { id: 'fzr', label: 'FazerCards Auto', icon: '⚡', badge: 'API', badgeTone: 'bg-sky-500/20 text-sky-300 border border-sky-500/30' },
      ],
    },
  ];

  const pageMeta: Record<AdminTab, { title: string; desc: string }> = {
    dashboard: { title: 'Dashboard Overview', desc: 'Real-time revenue, pending orders & shop analytics' },
    orders: { title: 'Orders Management', desc: 'Approve slips, trigger auto-fill bot, or process refunds' },
    wallet: { title: 'Wallet Top-up Requests', desc: 'Verify customer deposit slips and credit wallets' },
    users: { title: 'Registered Users', desc: 'View customer wallet balances and adjust manually' },
    mapping: { title: 'Price Management & FZR Sync', desc: 'Sync live USD rates, calculate margins & manage categories' },
    calculator: { title: 'Profit & Margin Calculator', desc: 'Quick MMK cost and net profit estimator' },
    announcements: { title: 'Broadcast Announcements', desc: 'Publish promotions and system updates to the storefront' },
    jcplay: { title: 'JCPlay Auto Control', desc: 'Check Smile balance, inspect live prices & generate voucher codes' },
    fzr: { title: 'FazerCards Auto Top-up', desc: 'Check FZR balance, place direct admin orders & query order status' },
  };

  // ==================== LOGIN SCREEN ====================
  if (!isLoggedIn) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-[#090D16] text-slate-100 font-sans relative overflow-hidden">
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(99,102,241,0.14),transparent_55%)]" />

        <form onSubmit={handleLogin} className="w-full max-w-sm bg-[#101624] border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-indigo-500 to-emerald-400" />

          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#090D16] border border-slate-700/80 flex items-center justify-center overflow-hidden shadow-lg">
            <img
              src="/painggyi-logo.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<span class="text-xl font-black text-sky-400">PG</span>';
              }}
            />
          </div>

          <h1 className="text-xl font-black text-center text-white tracking-tight">Paing Gyi Admin</h1>
          <p className="text-center text-xs text-slate-400 mt-1 mb-7">Sign in to manage painggyishop.cyou</p>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Username</label>
              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full px-4 py-3 text-sm font-medium ${uiInput}`}
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-3 text-sm font-medium ${uiInput}`}
                required
              />
            </div>

            <button type="submit" className={`w-full py-3.5 text-sm mt-2 ${primaryBtn}`}>
              Sign In to Console
            </button>
          </div>
        </form>
      </main>
    );
  }

  const pendingOrdersPreview = orders.filter((o) => o.status === 'pending').slice(0, 5);

  return (
    <main className="min-h-screen bg-[#090D16] text-slate-100 font-sans flex flex-col lg:flex-row h-screen overflow-hidden relative selection:bg-sky-500/30">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(56,189,248,0.08),transparent_45%),radial-gradient(ellipse_at_bottom_left,_rgba(99,102,241,0.08),transparent_45%)]" />

      {/* ==================== DESKTOP SIDEBAR ==================== */}
      <aside className="hidden lg:flex w-64 bg-[#0D1320] border-r border-slate-800/90 flex-col shrink-0 z-20">
        <div className="h-18 px-5 py-4 flex items-center gap-3 border-b border-slate-800/80">
          <div className="w-10 h-10 rounded-xl bg-[#101624] border border-slate-700 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/painggyi-logo.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<span class="text-sm font-black text-sky-400">PG</span>';
              }}
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-black text-sm text-white tracking-tight truncate">PAING GYI SHOP</h1>
            <p className="text-[11px] text-sky-400 font-semibold truncate">Admin Console</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {navSections.map((section) => (
            <div key={section.title}>
              <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {section.title}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => switchTab(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30 shadow-sm'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-sm">{item.icon}</span>
                        <span>{item.label}</span>
                      </span>
                      {item.badge !== undefined && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${item.badgeTone}`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-800/80 space-y-2">
          <button
            onClick={() => {
              fetchOrders();
              fetchWalletTopups();
              fetchUsers();
            }}
            className={`w-full py-2 text-xs ${secondaryBtn}`}
          >
            🔄 Sync All Data
          </button>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-bold text-rose-300 transition-all"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* ==================== MAIN SHELL ==================== */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        {/* Top Header */}
        <header className="px-5 lg:px-8 py-4 border-b border-slate-800/80 bg-[#0B101B]/90 backdrop-blur-md flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2 className="text-lg lg:text-xl font-black text-white tracking-tight truncate">
              {pageMeta[activeTab].title}
            </h2>
            <p className="text-[11px] text-slate-400 hidden sm:block truncate">{pageMeta[activeTab].desc}</p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => {
                fetchOrders();
                fetchWalletTopups();
                fetchUsers();
              }}
              className={`px-3 py-2 text-xs ${secondaryBtn}`}
            >
              🔄 Refresh
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#101624] border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-bold text-slate-200">Admin</span>
            </div>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="lg:hidden px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs font-bold text-rose-300"
            >
              Exit
            </button>
          </div>
        </header>

        {/* Mobile Tab Bar */}
        <div className="lg:hidden px-4 py-2.5 border-b border-slate-800/80 bg-[#0B101B] flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: 'dashboard', label: '📊 Dashboard' },
            { id: 'orders', label: `🧾 Orders (${stats.pendingOrders})` },
            { id: 'wallet', label: `💳 Wallet (${stats.pendingWallets})` },
            { id: 'users', label: `👥 Users (${usersList.length})` },
            { id: 'mapping', label: '🏷️ Prices' },
            { id: 'calculator', label: '🧮 Calc' },
            { id: 'announcements', label: '📢 Broadcast' },
            { id: 'jcplay', label: '🎟️ JCPlay' },
            { id: 'fzr', label: '⚡ FZR' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id as AdminTab)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                  : 'bg-[#101624] text-slate-400 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Viewport */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-7 space-y-6">
          {/* ==================== 1. DASHBOARD ==================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className={`p-5 ${highlightCard}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">Today&apos;s Sales</span>
                    <span className="text-lg">💰</span>
                  </div>
                  <p className="text-2xl lg:text-3xl font-black text-white tracking-tight">
                    {stats.todaySales.toLocaleString()} <span className="text-xs font-semibold text-slate-400">Ks</span>
                  </p>
                </div>

                <div className={`p-5 ${panelCard}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">This Month</span>
                    <span className="text-lg">📈</span>
                  </div>
                  <p className="text-2xl lg:text-3xl font-black text-white">
                    {stats.monthSales.toLocaleString()} <span className="text-xs font-semibold text-slate-400">Ks</span>
                  </p>
                </div>

                <div
                  onClick={() => {
                    setOrderStatusFilter('pending');
                    switchTab('orders');
                  }}
                  className={`p-5 cursor-pointer hover:border-amber-500/50 transition-colors ${panelCard}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">Pending Orders</span>
                    <span className="text-lg">⏳</span>
                  </div>
                  <p className="text-2xl lg:text-3xl font-black text-amber-400">{stats.pendingOrders}</p>
                </div>

                <div className={`p-5 ${panelCard}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Wallet Deposits</span>
                    <span className="text-lg">💳</span>
                  </div>
                  <p className="text-2xl lg:text-3xl font-black text-emerald-400">
                    {stats.totalWalletAmount.toLocaleString()} <span className="text-xs font-semibold text-slate-400">Ks</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Quick Pending Orders Queue */}
                <div className={`p-5 xl:col-span-2 ${panelCard}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-black text-white">Pending Orders Queue</h3>
                      <p className="text-[11px] text-slate-400">Latest manual orders awaiting verification</p>
                    </div>
                    <button
                      onClick={() => {
                        setOrderStatusFilter('pending');
                        switchTab('orders');
                      }}
                      className="text-xs font-bold text-sky-400 hover:text-sky-300"
                    >
                      View All →
                    </button>
                  </div>

                  {pendingOrdersPreview.length === 0 ? (
                    <div className={`p-8 text-center text-xs text-slate-400 ${subCard}`}>
                      All caught up — no pending orders right now.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {pendingOrdersPreview.map((order) => (
                        <div key={order.id} className={`p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${subCard}`}>
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={getGameLogo(order.game_name)} alt={order.game_name} className="w-10 h-10 rounded-xl object-cover shrink-0 border border-slate-700" />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-white truncate">
                                {order.game_name} — <span className="text-sky-300">{order.item_name}</span>
                              </p>
                              <p className="text-[11px] text-slate-400 truncate mt-0.5">
                                {order.player_id} {order.zone_id ? `(${order.zone_id})` : ''} • {Number(order.price).toLocaleString()} Ks •{' '}
                                <span className="uppercase text-amber-300">{order.payment_method}</span>
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {order.slip_url && (
                              <button
                                onClick={() => setSlipPreviewUrl(order.slip_url)}
                                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
                              >
                                🖼️ Slip
                              </button>
                            )}
                            <button
                              onClick={() => approveOrderForBot(order)}
                              className="px-2.5 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 text-xs font-bold"
                            >
                              🤖 Auto
                            </button>
                            <button
                              onClick={() => markAsDone(order.id)}
                              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold"
                            >
                              ✓ Done
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Analytics Summary */}
                <div className={`p-5 space-y-3 ${panelCard}`}>
                  <h3 className="text-sm font-black text-white mb-1">Business Analytics</h3>
                  <div className={`p-4 flex items-center justify-between ${subCard}`}>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-400">Completion Rate</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {stats.doneOrdersCount} / {stats.totalOrdersCount} orders
                      </p>
                    </div>
                    <p className="text-2xl font-black text-sky-400">{stats.completionRate}%</p>
                  </div>

                  <div className={`p-4 ${subCard}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-400">Top Selling Product</p>
                    <p className="text-base font-black text-white mt-1 truncate">{stats.topGame}</p>
                  </div>

                  <div className={`p-4 ${subCard}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-400">All-Time Revenue</p>
                    <p className="text-xl font-black text-emerald-400 mt-1">
                      {stats.totalSales.toLocaleString()} <span className="text-xs text-slate-400">Ks</span>
                    </p>
                  </div>

                  <div className={`p-4 flex items-center justify-between ${subCard}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-400">Registered Wallets</p>
                    <p className="text-xl font-black text-indigo-300">{usersList.length}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. ORDERS ==================== */}
          {activeTab === 'orders' && (
            <div className={`p-5 lg:p-6 max-w-7xl mx-auto flex flex-col ${panelCard}`}>
              <div className="flex flex-col xl:flex-row gap-3 mb-5 items-stretch xl:items-center justify-between">
                <div className="flex items-center gap-2 flex-wrap">
                  {['all', 'pending', 'approved', 'done', 'success', 'refunded'].map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        setOrderStatusFilter(st);
                        setOrderPage(1);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border transition-all ${
                        orderStatusFilter === st
                          ? 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                          : 'bg-[#0B101C] border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <input
                    type="text"
                    placeholder="Search Email, Game, Player ID or Item..."
                    value={orderSearch}
                    onChange={(e) => {
                      setOrderSearch(e.target.value);
                      setOrderPage(1);
                    }}
                    className={`px-3.5 py-2 text-xs w-full sm:w-64 ${uiInput}`}
                  />
                  <button
                    onClick={() => downloadCSV(filteredOrders, 'orders_export.csv')}
                    className={`px-3.5 py-2 text-xs shrink-0 ${secondaryBtn}`}
                  >
                    ⬇ Export CSV
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {paginatedOrders.length === 0 ? (
                  <div className={`p-10 text-center text-xs text-slate-400 ${subCard}`}>No matching orders found.</div>
                ) : (
                  paginatedOrders.map((order) => (
                    <div
                      key={order.id}
                      className={`p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-slate-700 transition-colors ${subCard}`}
                    >
                      <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                        <img
                          src={getGameLogo(order.game_name)}
                          alt={order.game_name}
                          className="w-11 h-11 rounded-xl object-cover shrink-0 border border-slate-700"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[11px] font-mono text-slate-500">#{order.id}</span>
                            <h4 className="font-bold text-white text-sm">{order.game_name}</h4>
                            <span className="text-xs font-bold text-sky-300">{order.item_name}</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1 break-all">
                            <span className="text-slate-200 font-semibold">{order.user_email || 'Guest User'}</span>
                            {' • '}
                            <span className="font-mono text-slate-300">ID: {order.player_id}</span>
                            {order.zone_id ? (
                              <span className="font-mono text-emerald-300"> | {order.zone_id}</span>
                            ) : null}
                          </p>
                          <p className="text-[10px] text-slate-500 mt-1">
                            {order.created_at ? new Date(order.created_at).toLocaleString() : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0 border-t lg:border-t-0 border-slate-800/80 pt-3 lg:pt-0">
                        <div className="text-left lg:text-right mr-1">
                          <p className="font-black text-white text-sm">{Number(order.price).toLocaleString()} Ks</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{order.payment_method}</p>
                        </div>

                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase border ${getStatusPillStyle(order.status)}`}>
                          {order.status}
                        </span>

                        <div className="flex items-center gap-1.5">
                          {order.slip_url && (
                            <button
                              onClick={() => setSlipPreviewUrl(order.slip_url)}
                              title="View Receipt Slip"
                              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200"
                            >
                              🖼️
                            </button>
                          )}
                          {order.status === 'pending' && (
                            <>
                              <button
                                onClick={() => approveOrderForBot(order)}
                                className="px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 text-xs font-bold"
                              >
                                🤖 Auto Fill
                              </button>
                              <button
                                onClick={() => markAsDone(order.id)}
                                title="Mark Done"
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold"
                              >
                                ✓
                              </button>
                            </>
                          )}
                          {order.status !== 'refunded' && (
                            <button
                              onClick={() => refundOrder(order)}
                              title="Refund to Wallet"
                              className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-300 text-xs font-bold"
                            >
                              🔙
                            </button>
                          )}
                          <button
                            onClick={() => deleteOrder(order.id)}
                            title="Delete Order"
                            className="px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-300 text-xs font-bold"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {totalOrderPages > 1 && (
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
                    disabled={orderPage === 1}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-35 ${secondaryBtn}`}
                  >
                    Prev
                  </button>
                  <span className="text-xs font-bold text-slate-400">
                    Page {orderPage} / {totalOrderPages}
                  </span>
                  <button
                    onClick={() => setOrderPage((p) => Math.min(totalOrderPages, p + 1))}
                    disabled={orderPage === totalOrderPages}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-35 ${secondaryBtn}`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 3. WALLET TOPUPS ==================== */}
          {activeTab === 'wallet' && (
            <div className={`p-5 lg:p-6 max-w-7xl mx-auto flex flex-col ${panelCard}`}>
              <div className="flex flex-col md:flex-row gap-3 mb-5 items-stretch md:items-center justify-between">
                <div className="flex items-center gap-2">
                  {['all', 'pending', 'done'].map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        setWalletStatusFilter(st);
                        setWalletPage(1);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border ${
                        walletStatusFilter === st
                          ? 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                          : 'bg-[#0B101C] border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {st === 'done' ? 'Approved' : st}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2.5">
                  <input
                    type="text"
                    placeholder="Search Email..."
                    value={walletSearch}
                    onChange={(e) => {
                      setWalletSearch(e.target.value);
                      setWalletPage(1);
                    }}
                    className={`px-3.5 py-2 text-xs flex-1 sm:w-64 ${uiInput}`}
                  />
                  <button
                    onClick={() => downloadCSV(filteredWalletTopups, 'wallet_export.csv')}
                    className={`px-3.5 py-2 text-xs shrink-0 ${secondaryBtn}`}
                  >
                    ⬇ Export CSV
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {paginatedWallet.map((topup) => (
                  <div key={topup.id} className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${subCard}`}>
                    <div>
                      <h4 className="font-bold text-white text-sm">{topup.email}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{new Date(topup.created_at).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-black text-emerald-400 text-sm mr-1">
                        +{Number(topup.amount).toLocaleString()} Ks
                      </span>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase border ${getStatusPillStyle(topup.status)}`}>
                        {topup.status}
                      </span>
                      {topup.slip_url && (
                        <button
                          onClick={() => setSlipPreviewUrl(topup.slip_url)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold"
                        >
                          🖼️ Slip
                        </button>
                      )}
                      {topup.status === 'pending' && (
                        <button
                          onClick={() => approveWalletTopup(topup.id, topup.email, topup.amount)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold"
                        >
                          ✓ Approve
                        </button>
                      )}
                      <button
                        onClick={() => deleteWalletTopup(topup.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-300 text-xs font-bold"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {totalWalletPages > 1 && (
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setWalletPage((p) => Math.max(1, p - 1))}
                    disabled={walletPage === 1}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-35 ${secondaryBtn}`}
                  >
                    Prev
                  </button>
                  <span className="text-xs font-bold text-slate-400">
                    Page {walletPage} / {totalWalletPages}
                  </span>
                  <button
                    onClick={() => setWalletPage((p) => Math.min(totalWalletPages, p + 1))}
                    disabled={walletPage === totalWalletPages}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-35 ${secondaryBtn}`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 4. USERS ==================== */}
          {activeTab === 'users' && (
            <div className={`p-5 lg:p-6 max-w-7xl mx-auto flex flex-col ${panelCard}`}>
              <div className="flex flex-col sm:flex-row gap-3 mb-5 items-stretch sm:items-center justify-between">
                <p className="text-xs font-bold text-slate-400">
                  Showing <span className="text-white">{filteredUsers.length}</span> registered wallet accounts
                </p>
                <input
                  type="text"
                  placeholder="Search User Email..."
                  value={userSearch}
                  onChange={(e) => {
                    setUserSearch(e.target.value);
                    setUserPage(1);
                  }}
                  className={`px-3.5 py-2 text-xs sm:w-72 ${uiInput}`}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {paginatedUsers.map((user, index) => (
                  <div key={user.email || index} className={`p-4 flex items-center justify-between gap-3 ${subCard}`}>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-100 text-xs truncate">{user.email}</p>
                      <p className="font-black text-emerald-400 text-base mt-1">
                        {Number(user.balance).toLocaleString()} <span className="text-[11px] font-semibold text-slate-400">Ks</span>
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setAdjustUser({ email: user.email, balance: Number(user.balance || 0) });
                        setAdjustAmount('');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-300 text-xs font-bold shrink-0"
                    >
                      ± Adjust
                    </button>
                  </div>
                ))}
              </div>

              {totalUserPages > 1 && (
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setUserPage((p) => Math.max(1, p - 1))}
                    disabled={userPage === 1}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-35 ${secondaryBtn}`}
                  >
                    Prev
                  </button>
                  <span className="text-xs font-bold text-slate-400">
                    Page {userPage} / {totalUserPages}
                  </span>
                  <button
                    onClick={() => setUserPage((p) => Math.min(totalUserPages, p + 1))}
                    disabled={userPage === totalUserPages}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-35 ${secondaryBtn}`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 5. PRICE MANAGEMENT & SYNC ==================== */}
          {activeTab === 'mapping' && (
            <div className="max-w-7xl mx-auto space-y-5">
              {/* Action Toolbar */}
              <div className={`p-5 ${panelCard}`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                  <div>
                    <h3 className="text-base font-black text-white">FazerCards Sync &amp; Bulk Pricing</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Server ID မထပ်ဘဲ (`category__offer_id`) Item အစုံ Import / Live Sync လုပ်နိုင်ပါတယ်
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={importAllFzrItems}
                      disabled={isImportingAllFzr || isSyncingFzrPrices}
                      className="px-4 py-2.5 rounded-xl font-bold text-xs bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40"
                    >
                      {isImportingAllFzr ? 'Importing...' : '📥 Import All FZR'}
                    </button>
                    <button
                      onClick={syncLiveFzrPricesNow}
                      disabled={isSyncingFzrPrices || isImportingAllFzr}
                      className="px-4 py-2.5 rounded-xl font-bold text-xs bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/40"
                    >
                      {isSyncingFzrPrices ? 'Syncing...' : '🔄 Sync Live Prices'}
                    </button>
                    <button
                      onClick={handleSavePrices}
                      disabled={isSaving}
                      className={`px-5 py-2.5 text-xs ${primaryBtn}`}
                    >
                      {isSaving ? 'Saving...' : '💾 Save All Changes'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5 items-end">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">Exchange Rate (MMK / USD)</label>
                    <input
                      type="number"
                      value={bulkRate}
                      onChange={(e) => setBulkRate(Number(e.target.value))}
                      className={`w-full px-3.5 py-2.5 text-sm font-black ${uiInput}`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">Profit Margin (%)</label>
                    <input
                      type="number"
                      value={bulkMargin}
                      onChange={(e) => setBulkMargin(Number(e.target.value))}
                      className={`w-full px-3.5 py-2.5 text-sm font-black ${uiInput}`}
                    />
                  </div>
                  <button onClick={applyBulkPricing} className={`py-2.5 px-5 text-xs ${secondaryBtn}`}>
                    ✨ Auto Calculate All
                  </button>
                </div>

                {priceSyncNotice && (
                  <div className="mt-4 p-3.5 rounded-xl bg-sky-500/15 border border-sky-500/40 text-sky-200 text-xs font-bold">
                    {priceSyncNotice}
                  </div>
                )}
                {priceSyncDebug && (
                  <div className="mt-4 p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs font-mono break-all">
                    {priceSyncDebug}
                  </div>
                )}
                {saveSuccess && (
                  <div className="mt-4 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                    ✅ Prices &amp; Category Groups saved successfully!
                  </div>
                )}
              </div>

              {/* Live FZR Offer Inspector */}
              {fzrAllOffersCache.length > 0 && (
                <div className={`p-5 space-y-3 ${panelCard}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xs font-black uppercase text-sky-400">
                        📋 FazerCards Live USD Price List ({fzrAllOffersCache.length} Offers)
                      </h3>
                      <p className="text-[11px] text-slate-400">FazerCards ယနေ့ USD ဈေးအမှန်များ</p>
                    </div>
                    <select
                      value={fzrInspectCategory}
                      onChange={(e) => setFzrInspectCategory(e.target.value)}
                      className={`px-3.5 py-2 text-xs font-bold ${uiInput}`}
                    >
                      {uniqueFzrCategories.map(([cid, cname]) => (
                        <option key={cid} value={cid} className="bg-[#090D16]">
                          {cname} ({cid})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1">
                    {fzrAllOffersCache
                      .filter((o) => String(o.category_id) === String(fzrInspectCategory))
                      .map((o, idx) => (
                        <div key={`${o.offer_id}-${idx}`} className={`p-2.5 flex items-center justify-between gap-2 text-xs ${subCard}`}>
                          <div className="truncate">
                            <p className="font-bold text-white truncate">{o.title}</p>
                            <p className="text-[10px] text-slate-500 font-mono truncate">{o.offer_id}</p>
                          </div>
                          <span className="font-black text-emerald-400 shrink-0">${Number(o.usd).toFixed(4)}</span>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Category Filter & Accordion List */}
              <div className={`p-5 space-y-4 ${panelCard}`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: `All (${Object.keys(gamePrices).length})` },
                      {
                        id: 'game',
                        label: `🎮 Games (${Object.keys(gamePrices).filter((k) => getGroupForCategory(k) === 'game').length})`,
                      },
                      {
                        id: 'voucher',
                        label: `💳 Vouchers (${Object.keys(gamePrices).filter((k) => getGroupForCategory(k) === 'voucher').length})`,
                      },
                      {
                        id: 'vpn',
                        label: `🛡️ VPN (${Object.keys(gamePrices).filter((k) => getGroupForCategory(k) === 'vpn').length})`,
                      },
                    ].map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setPriceGroupFilter(pill.id as any)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                          priceGroupFilter === pill.id
                            ? 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                            : 'bg-[#0B101C] border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {pill.label}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    placeholder="🔍 Search Game or Item..."
                    value={priceCategorySearch}
                    onChange={(e) => setPriceCategorySearch(e.target.value)}
                    className={`px-3.5 py-2 text-xs w-full lg:w-72 ${uiInput}`}
                  />
                </div>

                <div className="space-y-2.5">
                  {filteredPriceEntries.map(([categoryKey, items]) => {
                    const catAliases = CATEGORY_ALIASES[categoryKey] || [categoryKey.toLowerCase()];
                    const categoryFzrOffers = fzrAllOffersCache.filter((o) =>
                      catAliases.includes(String(o.category_id).toLowerCase())
                    );
                    const currentGroup = getGroupForCategory(categoryKey);
                    const isOpen = expandedCategory === categoryKey;

                    return (
                      <div key={categoryKey} className={`overflow-hidden ${subCard}`}>
                        <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-4">
                          <button
                            type="button"
                            onClick={() => setExpandedCategory(isOpen ? null : categoryKey)}
                            className="text-left flex-1"
                          >
                            <h3 className="text-white font-bold text-sm">
                              {categoryNames[categoryKey] || formatCategoryDisplayName(categoryKey)}
                            </h3>
                            <p className="text-[11px] text-slate-500 font-mono">{categoryKey}</p>
                          </button>

                          <div className="flex items-center gap-2.5">
                            <select
                              value={currentGroup}
                              onChange={(e) =>
                                setCategoryGroups((prev) => ({
                                  ...prev,
                                  [categoryKey]: e.target.value as CategoryGroup,
                                }))
                              }
                              className={`px-2.5 py-1.5 text-[11px] font-bold ${uiInput}`}
                            >
                              <option value="game" className="bg-[#090D16]">🎮 Topup Games</option>
                              <option value="voucher" className="bg-[#090D16]">💳 Gift Card &amp; Voucher</option>
                              <option value="vpn" className="bg-[#090D16]">🛡️ VPN &amp; Apps</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => setExpandedCategory(isOpen ? null : categoryKey)}
                              className="text-xs font-bold text-slate-300 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700"
                            >
                              {items.length} items {isOpen ? '▲' : '▼'}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="p-4 border-t border-slate-800 bg-[#090D16]/70">
                            {items.length === 0 ? (
                              <p className="text-xs text-slate-500 text-center py-4">
                                No items in DB yet — click &quot;Import All FZR&quot; above to sync items automatically.
                              </p>
                            ) : (
                              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                                {(items as any[]).map((item) => {
                                  const itemKey = `${categoryKey}::${item.id}`;
                                  const isLive = !!liveSyncedKeys[itemKey] || item.bonus === 'FZR Auto';
                                  return (
                                    <div key={item.id} className="p-3.5 rounded-xl border border-slate-800 bg-[#101624]">
                                      <div className="flex items-center justify-between gap-2 mb-2.5">
                                        <h4 className="text-slate-100 font-bold text-xs truncate">{item.name}</h4>
                                        {isLive ? (
                                          <span className="shrink-0 text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                            LIVE FZR
                                          </span>
                                        ) : (
                                          <span className="shrink-0 text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                                            MANUAL
                                          </span>
                                        )}
                                      </div>
                                      <div className="grid grid-cols-2 gap-2">
                                        <div>
                                          <span className="text-[10px] text-slate-500 block mb-1">Base USD</span>
                                          <input
                                            type="text"
                                            placeholder="USD"
                                            value={item.base_usd || ''}
                                            onChange={(e) => handlePriceChange(categoryKey, item.id, e.target.value, 'base_usd')}
                                            className={`w-full py-1.5 px-2.5 text-xs font-bold ${uiInput}`}
                                          />
                                        </div>
                                        <div>
                                          <span className="text-[10px] text-slate-500 block mb-1">Sell MMK</span>
                                          <input
                                            type="text"
                                            value={item.price || ''}
                                            onChange={(e) => handlePriceChange(categoryKey, item.id, e.target.value, 'price')}
                                            className={`w-full py-1.5 px-2.5 text-sky-300 text-xs font-black ${uiInput}`}
                                          />
                                        </div>
                                      </div>
                                      {categoryFzrOffers.length > 0 && (
                                        <select
                                          value={manualFzrOfferLinks[itemKey] || ''}
                                          onChange={(e) => handleLinkFzrOfferToItem(categoryKey, item.id, e.target.value)}
                                          className={`mt-2.5 w-full py-1.5 px-2.5 text-[11px] font-semibold ${uiInput}`}
                                        >
                                          <option value="" className="bg-[#090D16]">
                                            {isLive ? '✓ Auto-matched FZR Offer' : 'Link FZR Offer manually...'}
                                          </option>
                                          {categoryFzrOffers.map((fo, i) => {
                                            const val = `${String(fo.category_id).toLowerCase()}::${String(fo.offer_id).toLowerCase()}`;
                                            return (
                                              <option key={`${val}-${i}`} value={val} className="bg-[#090D16]">
                                                {fo.title} (${Number(fo.usd).toFixed(4)})
                                              </option>
                                            );
                                          })}
                                        </select>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 6. CALCULATOR ==================== */}
          {activeTab === 'calculator' && (
            <div className={`p-6 max-w-3xl mx-auto ${panelCard}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`space-y-4 p-5 ${subCard}`}>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1.5">Exchange Rate (Ks)</label>
                    <input
                      type="number"
                      value={calcRate}
                      onChange={(e) => setCalcRate(Number(e.target.value))}
                      className={`w-full px-4 py-3 text-base font-black ${uiInput}`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1.5">Base Cost in USD ($)</label>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={calcUsd}
                      onChange={(e) => setCalcUsd(e.target.value)}
                      className={`w-full px-4 py-3 text-base font-black ${uiInput}`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1.5">Selling Price in MMK (Ks)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={calcSell}
                      onChange={(e) => setCalcSell(e.target.value)}
                      className={`w-full px-4 py-3 text-base font-black ${uiInput}`}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-4 justify-center">
                  {(() => {
                    const costMmk = Number(calcUsd) * calcRate;
                    const profit = Number(calcSell) - costMmk;
                    const pct = costMmk > 0 ? ((profit / costMmk) * 100).toFixed(1) : '0.0';
                    return (
                      <>
                        <div className={`p-5 ${subCard}`}>
                          <p className="text-[11px] font-bold text-slate-400 uppercase">Base Cost (အရင်း)</p>
                          <p className="text-2xl font-black text-white mt-1">
                            {costMmk > 0 ? costMmk.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} Ks
                          </p>
                        </div>
                        <div className={`p-5 ${highlightCard}`}>
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] font-bold text-emerald-300 uppercase">Net Profit (အမြတ်ငွေ)</p>
                            <span className="text-xs font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                              {pct}%
                            </span>
                          </div>
                          <p className={`text-3xl font-black mt-1 ${profit < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                            {profit !== 0 ? profit.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} Ks
                          </p>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 7. ANNOUNCEMENTS ==================== */}
          {activeTab === 'announcements' && (
            <div className={`p-6 max-w-2xl mx-auto ${panelCard}`}>
              <form onSubmit={handleSendAnnouncement} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">Title</label>
                  <input
                    type="text"
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                    placeholder="Message Title"
                    className={`w-full px-4 py-3 text-sm font-bold ${uiInput}`}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAnnType('promo')}
                    className={`py-2.5 rounded-xl border text-xs font-bold ${
                      annType === 'promo'
                        ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                        : 'bg-[#0B101C] border-slate-800 text-slate-400'
                    }`}
                  >
                    🎁 Promotion
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnnType('system')}
                    className={`py-2.5 rounded-xl border text-xs font-bold ${
                      annType === 'system'
                        ? 'bg-sky-500/15 border-sky-500/50 text-sky-300'
                        : 'bg-[#0B101C] border-slate-800 text-slate-400'
                    }`}
                  >
                    ℹ️ System Update
                  </button>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">Message</label>
                  <textarea
                    value={annMessage}
                    onChange={(e) => setAnnMessage(e.target.value)}
                    placeholder="Detailed Message..."
                    rows={5}
                    className={`w-full px-4 py-3 text-sm ${uiInput}`}
                    required
                  />
                </div>
                <button type="submit" disabled={isSendingAnn} className={`w-full py-3.5 text-sm ${primaryBtn}`}>
                  {isSendingAnn ? 'Sending...' : '📢 Send Broadcast Now'}
                </button>
              </form>
            </div>
          )}

          {/* ==================== 8. JCPLAY AUTO ==================== */}
          {activeTab === 'jcplay' && (
            <div className="max-w-7xl mx-auto space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-5 ${highlightCard}`}>
                  <p className="text-[11px] font-bold uppercase text-sky-300">JCPlay Balance (USD)</p>
                  <p className="text-3xl font-black text-white mt-1.5">
                    {jcBalanceUsd !== null ? `$${jcBalanceUsd.toFixed(3)}` : '---'}
                  </p>
                </div>
                <div className={`p-5 ${panelCard}`}>
                  <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">Rate (MMK / USD)</label>
                  <input
                    type="number"
                    value={jcRateMmk}
                    onChange={(e) => setJcRateMmk(Number(e.target.value) || 4500)}
                    className={`w-full px-3.5 py-2 text-sm font-black ${uiInput}`}
                  />
                </div>
                <div className={`p-5 ${panelCard}`}>
                  <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">Profit Margin (%)</label>
                  <input
                    type="number"
                    value={jcProfitPct}
                    onChange={(e) => setJcProfitPct(Number(e.target.value) || 0)}
                    className={`w-full px-3.5 py-2 text-sm font-black ${uiInput}`}
                  />
                </div>
              </div>

              {jcStatusMsg && (
                <div className="p-3.5 rounded-xl bg-sky-500/15 border border-sky-500/35 text-xs font-bold text-sky-200">
                  {jcStatusMsg}
                </div>
              )}

              <div className={`p-5 space-y-4 ${panelCard}`}>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="flex-1">
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">JCPlay Product Code</label>
                    <select
                      value={jcSelectedProduct}
                      onChange={(e) => {
                        setJcSelectedProduct(e.target.value);
                        fetchJcplayData(e.target.value);
                      }}
                      className={`w-full px-3.5 py-2.5 text-xs font-bold ${uiInput}`}
                    >
                      <option value="smileonecode" className="bg-[#090D16]">smileonecode (Smile One Code)</option>
                      <option value="smilecoinbr" className="bg-[#090D16]">smilecoinbr (Smile Coin BR)</option>
                      <option value="smilecoinph" className="bg-[#090D16]">smilecoinph (Smile Coin PH)</option>
                      <option value="smilecoinru" className="bg-[#090D16]">smilecoinru (Smile Coin RU)</option>
                      <option value="hokbr" className="bg-[#090D16]">hokbr (Honor of Kings BR)</option>
                      <option value="pubgmobileph" className="bg-[#090D16]">pubgmobileph (PUBG Mobile PH)</option>
                    </select>
                  </div>
                  <button
                    onClick={() => fetchJcplayData()}
                    disabled={jcLoadingPrices}
                    className={`px-4 py-2.5 text-xs shrink-0 ${secondaryBtn}`}
                  >
                    {jcLoadingPrices ? 'Loading...' : '🔄 Refresh Prices'}
                  </button>
                </div>

                {jcLoadingPrices ? (
                  <div className="text-center py-8 text-xs font-bold text-sky-300">Loading live JCPlay items...</div>
                ) : jcProducts.length === 0 ? (
                  <div className="text-center py-8 text-xs text-slate-400">Item မတွေ့ပါ — Refresh နှိပ်၍ စစ်ဆေးပါ။</div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {jcProducts.map((p: any) => {
                      const costUsd = Number(p.price || 0);
                      const costMmk = Math.ceil(costUsd * jcRateMmk);
                      const sellMmk = Math.ceil((costUsd * jcRateMmk * (1 + jcProfitPct / 100)) / 100) * 100;
                      const profitMmk = sellMmk - costMmk;
                      const isPicked = String(p.id) === String(jcSelectedPkgId);

                      return (
                        <div
                          key={p.id}
                          onClick={() => setJcSelectedPkgId(String(p.id))}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                            isPicked
                              ? 'bg-sky-500/15 border-sky-400'
                              : 'bg-[#0B101C] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <span className="text-xs font-bold text-white">{p.spu}</span>
                            <span className="text-[11px] font-mono text-sky-300">${costUsd.toFixed(3)}</span>
                          </div>
                          <div className="mt-2 pt-2 border-t border-slate-800 flex justify-between text-[11px]">
                            <span className="text-slate-400">
                              Sell: <strong className="text-white">{sellMmk.toLocaleString()} Ks</strong>
                            </span>
                            <span className="text-emerald-400 font-bold">+{profitMmk.toLocaleString()} Ks</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <form onSubmit={handleJcplayDirectOrder} className={`p-5 space-y-4 ${panelCard}`}>
                  <h3 className="text-sm font-black text-white">🎟️ Direct Code Generator</h3>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">Package</label>
                    <select
                      value={jcSelectedPkgId}
                      onChange={(e) => setJcSelectedPkgId(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-xs font-bold ${uiInput}`}
                    >
                      {jcProducts.map((p: any) => (
                        <option key={p.id} value={String(p.id)} className="bg-[#090D16]">
                          {p.spu} (${Number(p.price || 0).toFixed(3)})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">Note / Account Info</label>
                    <input
                      type="text"
                      value={jcAccountInfo}
                      onChange={(e) => setJcAccountInfo(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-xs font-bold ${uiInput}`}
                    />
                  </div>
                  <button type="submit" disabled={jcOrdering || !jcSelectedPkgId} className={`w-full py-3 text-xs ${primaryBtn}`}>
                    {jcOrdering ? 'Buying & Generating Code...' : 'Buy Now & Get Code'}
                  </button>

                  {jcIssuedCodes.length > 0 && (
                    <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/35 space-y-2">
                      <p className="text-[10px] font-black uppercase text-emerald-300">Issued Voucher Code</p>
                      {jcIssuedCodes.map((code, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-[#090D16] font-mono text-xs font-black text-white select-all break-all">
                          {code}
                        </div>
                      ))}
                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(jcIssuedCodes.join('\n'));
                            setJcCopied(true);
                            setTimeout(() => setJcCopied(false), 2000);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/25 text-emerald-200 text-xs font-bold"
                        >
                          {jcCopied ? 'Copied ✓' : 'Copy Code'}
                        </button>
                        {jcLastOrderId && <span className="text-[11px] font-mono text-slate-400">ID: {jcLastOrderId}</span>}
                      </div>
                    </div>
                  )}
                </form>

                <div className={`p-5 space-y-4 ${panelCard}`}>
                  <h3 className="text-sm font-black text-white">🔍 Query JCPlay Order Status</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="JCPlay Order ID ထည့်ပါ"
                      value={jcQueryOrderId}
                      onChange={(e) => setJcQueryOrderId(e.target.value)}
                      className={`flex-1 px-3.5 py-2.5 text-xs font-bold ${uiInput}`}
                    />
                    <button type="button" onClick={handleJcplayQueryOrder} className={`px-4 py-2.5 text-xs ${primaryBtn}`}>
                      Query
                    </button>
                  </div>
                  {jcQueryResult && (
                    <pre className="p-3.5 rounded-xl bg-[#090D16] border border-slate-800 text-[11px] font-mono text-sky-300 overflow-x-auto max-h-64">
                      {JSON.stringify(jcQueryResult, null, 2)}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 9. FAZERCARDS AUTO ==================== */}
          {activeTab === 'fzr' && (
            <div className="max-w-7xl mx-auto space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-5 ${highlightCard}`}>
                  <p className="text-[11px] font-bold uppercase text-sky-300">FazerCards Balance (USD)</p>
                  <p className="text-3xl font-black text-white mt-1.5">
                    {fzrBalanceUsd !== null ? `$${fzrBalanceUsd.toFixed(3)}` : '---'}
                  </p>
                </div>
                <div className={`p-5 flex items-center justify-between gap-4 ${panelCard}`}>
                  <div>
                    <p className="text-xs font-bold text-white">FazerCards Live API</p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {fzrBalanceUsd !== null
                        ? 'Connected and balance synced.'
                        : 'Click Refresh to pull balance & categories.'}
                    </p>
                  </div>
                  <button
                    onClick={fetchFzrCatalog}
                    disabled={fzrLoadingCatalog}
                    className={`px-4 py-2.5 text-xs shrink-0 ${secondaryBtn}`}
                  >
                    {fzrLoadingCatalog ? 'Loading...' : '🔄 Refresh'}
                  </button>
                </div>
              </div>

              {fzrStatusMsg && (
                <div className="p-3.5 rounded-xl bg-sky-500/15 border border-sky-500/35 text-xs font-bold text-sky-200">
                  {fzrStatusMsg}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <form onSubmit={handleFzrAutoOrder} className={`p-5 space-y-4 ${panelCard}`}>
                  <h3 className="text-sm font-black text-white">⚡ Direct Admin Top-up Order</h3>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">category_id</label>
                    {fzrCategories.length > 0 ? (
                      <select
                        value={fzrCategoryId}
                        onChange={(e) => {
                          setFzrCategoryId(e.target.value);
                          fetchFzrOffers(e.target.value);
                        }}
                        className={`w-full px-3.5 py-2.5 text-xs font-bold ${uiInput}`}
                      >
                        {fzrCategories.map((c: any, idx: number) => {
                          const cid = String(c.category_id || c.id || idx);
                          return (
                            <option key={cid} value={cid} className="bg-[#090D16]">
                              {c.name || c.title || cid} ({cid})
                            </option>
                          );
                        })}
                      </select>
                    ) : (
                      <input
                        type="text"
                        placeholder="category_id ထည့်ပါ"
                        value={fzrCategoryId}
                        onChange={(e) => setFzrCategoryId(e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-xs font-bold ${uiInput}`}
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">offer_id</label>
                    {fzrOffers.length > 0 ? (
                      <select
                        value={fzrOfferId}
                        onChange={(e) => setFzrOfferId(e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-xs font-bold ${uiInput}`}
                      >
                        {fzrOffers.map((o: any, idx: number) => {
                          const oid = String(o.offer_id || o.id || idx);
                          return (
                            <option key={oid} value={oid} className="bg-[#090D16]">
                              {o.name || o.title || oid} ({oid})
                            </option>
                          );
                        })}
                      </select>
                    ) : (
                      <input
                        type="text"
                        placeholder="offer_id ထည့်ပါ"
                        value={fzrOfferId}
                        onChange={(e) => setFzrOfferId(e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-xs font-bold ${uiInput}`}
                      />
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Player ID</label>
                      <input
                        type="text"
                        placeholder="Player ID"
                        value={fzrField1}
                        onChange={(e) => setFzrField1(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-bold ${uiInput}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Server / Zone</label>
                      <input
                        type="text"
                        placeholder="Zone ID"
                        value={fzrField2}
                        onChange={(e) => setFzrField2(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-bold ${uiInput}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Extra (Opt)</label>
                      <input
                        type="text"
                        placeholder="Optional"
                        value={fzrField3}
                        onChange={(e) => setFzrField3(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-bold ${uiInput}`}
                      />
                    </div>
                  </div>

                  <button type="submit" disabled={fzrOrdering} className={`w-full py-3 text-xs ${primaryBtn}`}>
                    {fzrOrdering ? 'Submitting Order...' : 'Submit Auto Top-up Order'}
                  </button>

                  {fzrOrderResult && (
                    <pre className="p-3.5 rounded-xl bg-[#090D16] border border-slate-800 text-[11px] font-mono text-sky-300 overflow-x-auto max-h-60">
                      {JSON.stringify(fzrOrderResult, null, 2)}
                    </pre>
                  )}
                </form>

                <div className={`p-5 space-y-4 ${panelCard}`}>
                  <h3 className="text-sm font-black text-white">🔍 Query FazerCards Order Status</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Order ID ထည့်ပါ"
                      value={fzrQueryOrderId}
                      onChange={(e) => setFzrQueryOrderId(e.target.value)}
                      className={`flex-1 px-3.5 py-2.5 text-xs font-bold ${uiInput}`}
                    />
                    <button type="button" onClick={handleFzrQueryOrder} className={`px-4 py-2.5 text-xs ${primaryBtn}`}>
                      Query
                    </button>
                  </div>
                  {fzrQueryResult && (
                    <pre className="p-3.5 rounded-xl bg-[#090D16] border border-slate-800 text-[11px] font-mono text-sky-300 overflow-x-auto max-h-64">
                      {JSON.stringify(fzrQueryResult, null, 2)}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==================== SLIP PREVIEW LIGHTBOX ==================== */}
      {slipPreviewUrl && (
        <div
          onClick={() => setSlipPreviewUrl(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full bg-[#101624] border border-slate-700 rounded-2xl p-3 space-y-3 shadow-2xl"
          >
            <img src={slipPreviewUrl} alt="Receipt Slip" className="w-full max-h-[72vh] object-contain rounded-xl bg-[#090D16]" />
            <div className="grid grid-cols-2 gap-2">
              <a
                href={slipPreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`py-2.5 text-center text-xs ${secondaryBtn}`}
              >
                Open Original ↗
              </a>
              <button onClick={() => setSlipPreviewUrl(null)} className={`py-2.5 text-xs ${primaryBtn}`}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== WALLET ADJUST MODAL ==================== */}
      {adjustUser && (
        <div
          onClick={() => setAdjustUser(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-sm w-full bg-[#101624] border border-slate-700 rounded-2xl p-5 space-y-4 shadow-2xl"
          >
            <div>
              <h3 className="text-sm font-black text-white">Adjust User Wallet</h3>
              <p className="text-xs text-slate-400 truncate mt-0.5">{adjustUser.email}</p>
              <p className="text-sm font-black text-emerald-400 mt-1">
                Current: {adjustUser.balance.toLocaleString()} Ks
              </p>
            </div>
            <input
              type="number"
              placeholder="Amount (Ks)"
              value={adjustAmount}
              onChange={(e) => setAdjustAmount(e.target.value)}
              className={`w-full px-3.5 py-2.5 text-sm font-bold ${uiInput}`}
            />
            <div className="grid grid-cols-2 gap-2.5">
              <button
                disabled={isAdjustingWallet}
                onClick={() => handleManualWalletAdjust('add')}
                className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                + Add Balance
              </button>
              <button
                disabled={isAdjustingWallet}
                onClick={() => handleManualWalletAdjust('sub')}
                className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
              >
                - Deduct
              </button>
            </div>
            <button onClick={() => setAdjustUser(null)} className={`w-full py-2 text-xs ${secondaryBtn}`}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}