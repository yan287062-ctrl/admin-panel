'use client';

import React, { useState, useEffect, useMemo } from 'react';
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

// ==================== ORIPIOFIN LIGHT FINTECH DESIGN TOKENS ====================
const whiteCard =
  'bg-white border border-[#EAECEF] rounded-2xl shadow-[0_1px_3px_rgba(16,24,40,0.04)]';
const softInnerCard =
  'bg-[#F8F9FB] border border-[#ECEEF2] rounded-xl';
const lightInput =
  'bg-white border border-[#E2E6EC] rounded-xl text-[#111827] placeholder-[#9CA3AF] focus:border-[#0F7D4E] focus:ring-2 focus:ring-[#0F7D4E]/15 outline-none transition-all';
const emeraldBtn =
  'bg-[#0F7D4E] hover:bg-[#0B663F] text-white font-semibold rounded-xl shadow-sm transition-all active:scale-[0.98] disabled:opacity-50';
const darkBtn =
  'bg-gradient-to-r from-[#181A1F] to-[#2B2F38] hover:opacity-95 text-white font-semibold rounded-xl shadow-sm transition-all active:scale-[0.98] disabled:opacity-50';
const ghostBtn =
  'bg-white hover:bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB] font-semibold rounded-xl transition-all';

function getStatusMeta(status: string) {
  const s = String(status || '').toLowerCase();
  if (s === 'done' || s === 'success') {
    return { label: 'Completed', dot: 'bg-[#10B981]', text: 'text-[#059669]', pill: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]' };
  }
  if (s === 'pending') {
    return { label: 'Pending', dot: 'bg-[#F59E0B]', text: 'text-[#D97706]', pill: 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]' };
  }
  if (s === 'approved') {
    return { label: 'In Progress', dot: 'bg-[#3B82F6]', text: 'text-[#2563EB]', pill: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]' };
  }
  if (s === 'refunded') {
    return { label: 'Refunded', dot: 'bg-[#6366F1]', text: 'text-[#4F46E5]', pill: 'bg-[#EEF2FF] text-[#4F46E5] border-[#C7D2FE]' };
  }
  return { label: status || 'Failed', dot: 'bg-[#EF4444]', text: 'text-[#DC2626]', pill: 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]' };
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

function formatCompactMmk(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}k`;
  return String(Math.round(n));
}

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [sidebarSearch, setSidebarSearch] = useState('');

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

  // Dashboard Chart & Activity UI States
  const [chartMode, setChartMode] = useState<'daily' | 'monthly'>('monthly');
  const [hoveredBarIdx, setHoveredBarIdx] = useState<number | null>(null);
  const [dashActivitySearch, setDashActivitySearch] = useState('');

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

  useEffect(() => {
    if (isLoggedIn) {
      fetchOrders();
      fetchWalletTopups();
      fetchRealPrices();
      fetchUsers();
      fetchFzrBalance();
      fetchJcplayData('smileonecode');
    }
  }, [isLoggedIn]);

  // ==================== REAL CASH FLOW CHART DATA ====================
  const cashFlowBars = useMemo(() => {
    const now = new Date();
    const completedOrders = orders.filter((o) => o.status === 'done' || o.status === 'success');

    if (chartMode === 'daily') {
      const days: { label: string; fullLabel: string; total: number; count: number }[] = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        const label = d.toLocaleDateString('en-US', { weekday: 'short' });
        const fullLabel = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        const dayEnd = dayStart + 86400000;
        let total = 0;
        let count = 0;
        completedOrders.forEach((o) => {
          const t = new Date(o.created_at).getTime();
          if (t >= dayStart && t < dayEnd) {
            total += Number(o.price) || 0;
            count++;
          }
        });
        days.push({ label, fullLabel, total, count });
      }
      return days;
    }

    const months: { label: string; fullLabel: string; total: number; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleDateString('en-US', { month: 'short' });
      const fullLabel = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      const m = d.getMonth();
      const y = d.getFullYear();
      let total = 0;
      let count = 0;
      completedOrders.forEach((o) => {
        const od = new Date(o.created_at);
        if (od.getMonth() === m && od.getFullYear() === y) {
          total += Number(o.price) || 0;
          count++;
        }
      });
      months.push({ label, fullLabel, total, count });
    }
    return months;
  }, [orders, chartMode]);

  const maxChartVal = useMemo(() => {
    const mx = Math.max(...cashFlowBars.map((b) => b.total), 0);
    return mx > 0 ? mx : 100000;
  }, [cashFlowBars]);

  const peakBarIdx = useMemo(() => {
    let bestIdx = cashFlowBars.length - 1;
    let bestVal = -1;
    cashFlowBars.forEach((b, idx) => {
      if (b.total >= bestVal) {
        bestVal = b.total;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, [cashFlowBars]);

  const activeBarIdx = hoveredBarIdx !== null ? hoveredBarIdx : peakBarIdx;

  // ==================== ACTIONS ====================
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

  const dashRecentActivities = orders
    .filter((o) => {
      const q = dashActivitySearch.trim().toLowerCase();
      if (!q) return true;
      return (
        String(o.id || '').toLowerCase().includes(q) ||
        String(o.game_name || '').toLowerCase().includes(q) ||
        String(o.item_name || '').toLowerCase().includes(q) ||
        String(o.player_id || '').toLowerCase().includes(q) ||
        String(o.user_email || '').toLowerCase().includes(q)
      );
    })
    .slice(0, 8);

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

  const refreshEverything = () => {
    fetchOrders();
    fetchWalletTopups();
    fetchUsers();
    fetchFzrBalance();
    fetchJcplayData(jcSelectedProduct);
  };

  const navSections: {
    title: string;
    items: { id: AdminTab; label: string; icon: string; badge?: number }[];
  }[] = [
    {
      title: 'MAIN MENU',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
        { id: 'orders', label: 'Transactions', icon: '⇄', badge: stats.pendingOrders > 0 ? stats.pendingOrders : undefined },
        { id: 'wallet', label: 'Wallet Topups', icon: '◫', badge: stats.pendingWallets > 0 ? stats.pendingWallets : undefined },
        { id: 'users', label: 'Users', icon: '◎', badge: usersList.length },
      ],
    },
    {
      title: 'FEATURES',
      items: [
        { id: 'mapping', label: 'Prices & Sync', icon: '◈' },
        { id: 'calculator', label: 'Profit Calc', icon: '▤' },
        { id: 'announcements', label: 'Broadcast', icon: '✦' },
      ],
    },
    {
      title: 'INTEGRATIONS',
      items: [
        { id: 'jcplay', label: 'JCPlay Auto', icon: '❖' },
        { id: 'fzr', label: 'FazerCards API', icon: '⚡' },
      ],
    },
  ];

  const tabBreadcrumbs: Record<AdminTab, string> = {
    dashboard: 'Dashboard',
    orders: 'Transactions',
    wallet: 'Wallet Topups',
    users: 'Users',
    mapping: 'Prices & Sync',
    calculator: 'Profit Calculator',
    announcements: 'Broadcast',
    jcplay: 'JCPlay Auto',
    fzr: 'FazerCards API',
  };

  // ==================== LOGIN SCREEN (ORIPIOFIN LIGHT STYLE) ====================
  if (!isLoggedIn) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-[#F3F5F8] text-[#111827] font-sans">
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-white border border-[#E5E7EB] rounded-3xl p-8 shadow-[0_12px_40px_rgba(16,24,40,0.08)]">
          <div className="flex items-center justify-center gap-2.5 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-[#0F7D4E] flex items-center justify-center text-white font-black text-lg shadow-sm overflow-hidden">
              <img
                src="/painggyi-logo.jpg"
                alt="Logo"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<span>PG</span>';
                }}
              />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-[#111827] leading-tight">PaingGyiFin</h1>
              <p className="text-[11px] font-medium text-[#6B7280]">Admin Dashboard</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">Username</label>
              <input
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full px-3.5 py-2.5 text-sm ${lightInput}`}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-3.5 py-2.5 text-sm ${lightInput}`}
                required
              />
            </div>
            <button type="submit" className={`w-full py-3 text-sm mt-2 ${emeraldBtn}`}>
              Sign In
            </button>
          </div>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F7F9] text-[#111827] font-sans flex flex-col lg:flex-row h-screen overflow-hidden selection:bg-[#0F7D4E]/15">
      {/* ==================== LEFT SIDEBAR (ORIPIOFIN WHITE) ==================== */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-[#EAECEF] flex-col shrink-0 z-20">
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#0F7D4E] text-white flex items-center justify-center font-black text-xs shadow-sm overflow-hidden shrink-0">
            <img
              src="/painggyi-logo.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<span>⚡</span>';
              }}
            />
          </div>
          <span className="font-extrabold text-[16px] tracking-tight text-[#111827]">PaingGyiShop</span>
        </div>

        {/* Sidebar Search */}
        <div className="px-4 pb-3">
          <div className="relative flex items-center">
            <span className="absolute left-3 text-[#9CA3AF] text-xs">🔍</span>
            <input
              type="text"
              placeholder="Search"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              className="w-full bg-[#F7F8FA] border border-[#EAECEF] rounded-xl pl-8 pr-11 py-2 text-xs text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#0F7D4E]"
            />
            <span className="absolute right-2.5 text-[10px] font-semibold text-[#9CA3AF] bg-white border border-[#E5E7EB] px-1.5 py-0.5 rounded-md">
              ⌘K
            </span>
          </div>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 px-3 py-2 space-y-5 overflow-y-auto">
          {navSections.map((section) => {
            const items = section.items.filter((it) =>
              !sidebarSearch.trim() ? true : it.label.toLowerCase().includes(sidebarSearch.toLowerCase())
            );
            if (items.length === 0) return null;

            return (
              <div key={section.title}>
                <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                  {section.title}
                </p>
                <div className="space-y-1">
                  {items.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => switchTab(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-[#181A1F] via-[#23262F] to-[#2F333E] text-white shadow-[0_6px_16px_rgba(17,24,39,0.22)]'
                            : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className={`text-sm ${isActive ? 'text-white' : 'text-[#6B7280]'}`}>{item.icon}</span>
                          <span>{item.label}</span>
                        </span>
                        {item.badge !== undefined && (
                          <span
                            className={`text-[11px] font-bold px-1.5 py-0.5 rounded-md ${
                              isActive ? 'bg-white/15 text-white' : 'text-[#6B7280]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div>
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">GENERAL</p>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-[#4B5563] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-all"
            >
              <span>↪</span>
              <span>Log out</span>
            </button>
          </div>
        </nav>

        {/* Bottom Promo / Quick Sync Card (Matching Upgrade Pro Card) */}
        <div className="p-3.5">
          <div className="bg-[#F8F9FB] border border-[#EAECEF] rounded-2xl p-4">
            <div className="flex items-center gap-1.5 font-bold text-xs text-[#111827]">
              <span>Auto Sync Ready</span>
              <span>⚡</span>
            </div>
            <p className="text-[11px] text-[#6B7280] mt-1 leading-relaxed">
              Rate: 1 USD = {bulkRate.toLocaleString()} Ks • Margin {bulkMargin}%
            </p>
            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={() => switchTab('mapping')}
                className="flex-1 py-2 px-3 rounded-lg bg-[#0F7D4E] hover:bg-[#0B663F] text-white text-[11px] font-bold transition"
              >
                Sync Prices
              </button>
              <button
                onClick={refreshEverything}
                className="py-2 px-2.5 rounded-lg bg-white border border-[#E5E7EB] hover:bg-[#F3F4F6] text-[#374151] text-[11px] font-semibold"
              >
                Refresh
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* ==================== MAIN SHELL ==================== */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Bar (Breadcrumb + Actions) */}
        <header className="h-16 px-4 lg:px-7 bg-white border-b border-[#EAECEF] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 text-xs min-w-0">
            <button
              onClick={() => switchTab('dashboard')}
              className="w-7 h-7 rounded-lg border border-[#EAECEF] bg-white hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] shrink-0"
              title="Back to Dashboard"
            >
              ←
            </button>
            <div className="flex items-center gap-1.5 truncate">
              <span className="text-[#9CA3AF] font-medium hidden sm:inline">PaingGyiShop</span>
              <span className="text-[#D1D5DB] hidden sm:inline">›</span>
              <span className="font-bold text-[#111827] truncate">{tabBreadcrumbs[activeTab]}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => switchTab('orders')}
              className="relative w-9 h-9 rounded-full border border-[#EAECEF] bg-white hover:bg-[#F3F4F6] flex items-center justify-center text-sm text-[#4B5563]"
              title="Pending Orders"
            >
              🔔
              {stats.pendingOrders > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#0F7D4E] text-white text-[9px] font-bold flex items-center justify-center">
                  {stats.pendingOrders}
                </span>
              )}
            </button>

            <div className="hidden sm:flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-[#EAECEF] bg-[#F9FAFB]">
              <div className="w-7 h-7 rounded-full bg-[#181A1F] text-white flex items-center justify-center text-[10px] font-bold">
                AD
              </div>
              <span className="text-xs font-semibold text-[#111827]">Admin</span>
            </div>

            <button onClick={refreshEverything} className={`px-3.5 py-2 text-xs flex items-center gap-1.5 ${emeraldBtn}`}>
              <span>↻</span>
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              onClick={() => setIsLoggedIn(false)}
              className="lg:hidden px-2.5 py-2 rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] text-[#DC2626] text-xs font-bold"
            >
              Exit
            </button>
          </div>
        </header>

        {/* Mobile Horizontal Nav */}
        <div className="lg:hidden px-4 py-2.5 bg-white border-b border-[#EAECEF] flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'orders', label: `Orders (${stats.pendingOrders})` },
            { id: 'wallet', label: `Wallet (${stats.pendingWallets})` },
            { id: 'users', label: `Users (${usersList.length})` },
            { id: 'mapping', label: 'Prices' },
            { id: 'calculator', label: 'Calc' },
            { id: 'announcements', label: 'Broadcast' },
            { id: 'jcplay', label: 'JCPlay' },
            { id: 'fzr', label: 'FazerCards' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id as AdminTab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-[#181A1F] text-white shadow-sm'
                  : 'bg-[#F3F4F6] text-[#4B5563]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ==================== SCROLLABLE WORKSPACE ==================== */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-7">
          {/* ==================== 1. DASHBOARD (ORIPIOFIN OVERVIEW) ==================== */}
          {activeTab === 'dashboard' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              {/* Overview Heading Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl lg:text-2xl font-extrabold text-[#111827] tracking-tight">Overview</h1>
                  <p className="text-xs text-[#6B7280] mt-0.5">Here is the summary of overall Paing Gyi Shop data</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setChartMode(chartMode === 'monthly' ? 'daily' : 'monthly')}
                    className={`px-3.5 py-2 text-xs ${ghostBtn}`}
                  >
                    {chartMode === 'monthly' ? 'This Year ⌄' : 'Last 7 Days ⌄'}
                  </button>
                  <button onClick={refreshEverything} className={`px-3.5 py-2 text-xs ${ghostBtn}`}>
                    ↻ Reset Data
                  </button>
                </div>
              </div>

              {/* TOP 3 KPI CARDS (1 Featured Green + 2 Clean White) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Card 1: Featured Emerald Green Card */}
                <div className="rounded-2xl overflow-hidden border border-[#0B663F] bg-white shadow-[0_8px_24px_rgba(15,125,78,0.14)] flex flex-col">
                  <div className="p-5 bg-gradient-to-br from-[#128A56] via-[#0D6E44] to-[#064328] text-white flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white text-[#0F7D4E] flex items-center justify-center text-lg shadow-sm">
                          💳
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">All-Time Revenue</p>
                          <p className="text-[11px] text-emerald-100/80">Total completed orders</p>
                        </div>
                      </div>
                      <span className="text-emerald-200/70 text-sm">•••</span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-2.5 flex-wrap">
                      <p className="text-2xl lg:text-[28px] font-extrabold tracking-tight text-white">
                        {stats.totalSales.toLocaleString()} <span className="text-sm font-semibold text-emerald-100">Ks</span>
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-white text-[#0F7D4E] text-[10px] font-extrabold">
                        {stats.completionRate}% ↑
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => switchTab('orders')}
                    className="px-5 py-3 bg-white hover:bg-[#F9FAFB] flex items-center justify-between text-xs font-semibold text-[#374151] transition-colors"
                  >
                    <span>See details</span>
                    <span>→</span>
                  </button>
                </div>

                {/* Card 2: White KPI Card (This Month) */}
                <div className={`${whiteCard} overflow-hidden flex flex-col`}>
                  <div className="p-5 flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#111827] flex items-center justify-center text-lg">
                          📈
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#111827]">This Month Sales</p>
                          <p className="text-[11px] text-[#6B7280]">Monthly store performance</p>
                        </div>
                      </div>
                      <span className="text-[#9CA3AF] text-sm">•••</span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-2.5 flex-wrap">
                      <p className="text-2xl lg:text-[28px] font-extrabold tracking-tight text-[#111827]">
                        {stats.monthSales.toLocaleString()} <span className="text-sm font-semibold text-[#6B7280]">Ks</span>
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10px] font-bold">
                        {stats.doneOrdersCount} done ↑
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => switchTab('orders')}
                    className="px-5 py-3 border-t border-[#F0F1F4] hover:bg-[#F9FAFB] flex items-center justify-between text-xs font-semibold text-[#374151] transition-colors"
                  >
                    <span>View summary</span>
                    <span>→</span>
                  </button>
                </div>

                {/* Card 3: White KPI Card (Wallet Topups) */}
                <div className={`${whiteCard} overflow-hidden flex flex-col`}>
                  <div className="p-5 flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#111827] flex items-center justify-center text-lg">
                          🏦
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#111827]">Wallet Deposits</p>
                          <p className="text-[11px] text-[#6B7280]">Top Game: {stats.topGame}</p>
                        </div>
                      </div>
                      <span className="text-[#9CA3AF] text-sm">•••</span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-2.5 flex-wrap">
                      <p className="text-2xl lg:text-[28px] font-extrabold tracking-tight text-[#111827]">
                        {stats.totalWalletAmount.toLocaleString()} <span className="text-sm font-semibold text-[#6B7280]">Ks</span>
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10px] font-bold">
                        {usersList.length} users ↑
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => switchTab('wallet')}
                    className="px-5 py-3 border-t border-[#F0F1F4] hover:bg-[#F9FAFB] flex items-center justify-between text-xs font-semibold text-[#374151] transition-colors"
                  >
                    <span>Analyze performance</span>
                    <span>→</span>
                  </button>
                </div>
              </div>

              {/* MIDDLE ROW: MY WALLET (2x2) + CASH FLOW BAR CHART */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Left: Shop Wallets & Quick Balances (5 cols) */}
                <div className={`lg:col-span-5 p-5 ${whiteCard}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-base font-bold text-[#111827]">My Wallets &amp; APIs</h2>
                      <p className="text-[11px] text-[#6B7280] mt-0.5">
                        Today 1 USD = {bulkRate.toLocaleString()} MMK
                      </p>
                    </div>
                    <button
                      onClick={() => switchTab('mapping')}
                      className="px-3 py-1.5 rounded-full border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] text-[11px] font-semibold text-[#374151]"
                    >
                      + Sync Prices
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Mini Card 1: FZR USD */}
                    <div
                      onClick={() => switchTab('fzr')}
                      className={`${softInnerCard} p-3.5 cursor-pointer hover:border-[#0F7D4E]/40 transition-colors`}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-full bg-[#ECFDF5] text-[#0F7D4E] flex items-center justify-center text-[10px] font-bold">
                            ⚡
                          </span>
                          <span className="text-xs font-bold text-[#374151]">FZR USD</span>
                        </div>
                        <span className="text-[#9CA3AF] text-xs">⋮</span>
                      </div>
                      <p className="text-lg font-extrabold text-[#111827]">
                        {fzrBalanceUsd !== null ? `$${fzrBalanceUsd.toFixed(2)}` : '---'}
                      </p>
                      <p className="text-[10px] text-[#9CA3AF] mt-0.5">FazerCards API</p>
                      <p className="text-[10px] font-bold text-[#059669] mt-2">Active</p>
                    </div>

                    {/* Mini Card 2: JCPlay USD */}
                    <div
                      onClick={() => switchTab('jcplay')}
                      className={`${softInnerCard} p-3.5 cursor-pointer hover:border-[#0F7D4E]/40 transition-colors`}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center text-[10px] font-bold">
                            🎟
                          </span>
                          <span className="text-xs font-bold text-[#374151]">JCPlay</span>
                        </div>
                        <span className="text-[#9CA3AF] text-xs">⋮</span>
                      </div>
                      <p className="text-lg font-extrabold text-[#111827]">
                        {jcBalanceUsd !== null ? `$${jcBalanceUsd.toFixed(2)}` : '---'}
                      </p>
                      <p className="text-[10px] text-[#9CA3AF] mt-0.5">Smile Coin Points</p>
                      <p className="text-[10px] font-bold text-[#059669] mt-2">Active</p>
                    </div>

                    {/* Mini Card 3: Today Sales MMK */}
                    <div
                      onClick={() => switchTab('orders')}
                      className={`${softInnerCard} p-3.5 cursor-pointer hover:border-[#0F7D4E]/40 transition-colors`}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center text-[10px] font-bold">
                            ₭
                          </span>
                          <span className="text-xs font-bold text-[#374151]">Today MMK</span>
                        </div>
                        <span className="text-[#9CA3AF] text-xs">⋮</span>
                      </div>
                      <p className="text-lg font-extrabold text-[#111827] truncate">
                        {stats.todaySales.toLocaleString()}
                      </p>
                      <p className="text-[10px] text-[#9CA3AF] mt-0.5">Daily sales inflow</p>
                      <p className="text-[10px] font-bold text-[#059669] mt-2">Active</p>
                    </div>

                    {/* Mini Card 4: Pending Orders */}
                    <div
                      onClick={() => {
                        setOrderStatusFilter('pending');
                        switchTab('orders');
                      }}
                      className={`${softInnerCard} p-3.5 cursor-pointer hover:border-[#0F7D4E]/40 transition-colors`}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-full bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center text-[10px] font-bold">
                            ⏳
                          </span>
                          <span className="text-xs font-bold text-[#374151]">Pending</span>
                        </div>
                        <span className="text-[#9CA3AF] text-xs">⋮</span>
                      </div>
                      <p className="text-lg font-extrabold text-[#111827]">
                        {stats.pendingOrders} <span className="text-xs font-semibold text-[#6B7280]">orders</span>
                      </p>
                      <p className="text-[10px] text-[#9CA3AF] mt-0.5">Wallet req: {stats.pendingWallets}</p>
                      <p className={`text-[10px] font-bold mt-2 ${stats.pendingOrders > 0 ? 'text-[#D97706]' : 'text-[#059669]'}`}>
                        {stats.pendingOrders > 0 ? 'Action Needed' : 'All Clear'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Cash Flow Bar Chart (7 cols) */}
                <div className={`lg:col-span-7 p-5 flex flex-col justify-between ${whiteCard}`}>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="text-xs font-semibold text-[#6B7280]">Cash Flow</p>
                      <h2 className="text-2xl lg:text-[28px] font-extrabold text-[#111827] tracking-tight mt-0.5">
                        {cashFlowBars.reduce((s, b) => s + b.total, 0).toLocaleString()}{' '}
                        <span className="text-sm font-semibold text-[#6B7280]">Ks</span>
                      </h2>
                    </div>

                    <div className="flex items-center gap-1 bg-[#F3F4F6] p-1 rounded-full border border-[#EAECEF]">
                      <button
                        onClick={() => {
                          setChartMode('daily');
                          setHoveredBarIdx(null);
                        }}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                          chartMode === 'daily' ? 'bg-[#0F7D4E] text-white shadow-sm' : 'text-[#6B7280] hover:text-[#111827]'
                        }`}
                      >
                        Daily
                      </button>
                      <button
                        onClick={() => {
                          setChartMode('monthly');
                          setHoveredBarIdx(null);
                        }}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                          chartMode === 'monthly' ? 'bg-[#0F7D4E] text-white shadow-sm' : 'text-[#6B7280] hover:text-[#111827]'
                        }`}
                      >
                        • Monthly
                      </button>
                    </div>
                  </div>

                  {/* Pure CSS Interactive Bar Chart */}
                  <div className="relative pt-10 pb-2 flex items-end gap-3 h-56">
                    {/* Y-Axis Labels */}
                    <div className="hidden sm:flex flex-col justify-between h-full text-[10px] font-medium text-[#9CA3AF] pr-2 pb-6 select-none">
                      <span>{formatCompactMmk(maxChartVal)}</span>
                      <span>{formatCompactMmk(maxChartVal * 0.75)}</span>
                      <span>{formatCompactMmk(maxChartVal * 0.5)}</span>
                      <span>{formatCompactMmk(maxChartVal * 0.25)}</span>
                      <span>0k</span>
                    </div>

                    {/* Bars Area */}
                    <div className="flex-1 grid grid-cols-7 gap-2 sm:gap-3 h-full items-end">
                      {cashFlowBars.map((bar, idx) => {
                        const pct = maxChartVal > 0 ? Math.max(12, Math.round((bar.total / maxChartVal) * 100)) : 12;
                        const isHighlighted = idx === activeBarIdx;

                        return (
                          <div
                            key={`${bar.label}-${idx}`}
                            onMouseEnter={() => setHoveredBarIdx(idx)}
                            onMouseLeave={() => setHoveredBarIdx(null)}
                            className="flex flex-col items-center justify-end h-full relative group cursor-pointer"
                          >
                            {/* Floating Dark Tooltip on Active Bar */}
                            {isHighlighted && (
                              <div className="absolute -top-9 left-1/2 -translate-x-1/2 z-20 bg-[#181A1F] text-white rounded-xl px-3 py-2 shadow-lg whitespace-nowrap pointer-events-none">
                                <p className="text-[9px] text-slate-400 font-medium">{bar.fullLabel}</p>
                                <div className="flex items-center justify-between gap-3 text-[11px] font-bold mt-0.5">
                                  <span className="text-slate-300">Sales</span>
                                  <span>{bar.total.toLocaleString()} Ks</span>
                                </div>
                                <div className="flex items-center justify-between gap-3 text-[10px] text-emerald-400">
                                  <span>Orders</span>
                                  <span>{bar.count} done</span>
                                </div>
                              </div>
                            )}

                            <div className="w-full flex-1 flex items-end justify-center pb-2">
                              <div
                                style={{ height: `${pct}%` }}
                                className={`w-full max-w-[48px] rounded-t-xl transition-all duration-300 relative ${
                                  isHighlighted
                                    ? 'bg-gradient-to-b from-[#0E7D4E] via-[#2B9A69] to-[#D1EFE0]'
                                    : 'bg-gradient-to-b from-[#E3EBE6] to-[#F3F6F4] group-hover:from-[#C4E0D1]'
                                }`}
                              >
                                {isHighlighted && (
                                  <span className="w-3 h-3 rounded-full bg-[#0F7D4E] border-2 border-white shadow-md absolute -top-1.5 left-1/2 -translate-x-1/2" />
                                )}
                              </div>
                            </div>
                            <span
                              className={`text-[11px] font-semibold ${
                                isHighlighted ? 'text-[#111827] font-bold' : 'text-[#9CA3AF]'
                              }`}
                            >
                              {bar.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* BOTTOM ROW: RECENT ACTIVITIES TABLE */}
              <div className={`${whiteCard} overflow-hidden`}>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0F1F4]">
                  <h2 className="text-base font-bold text-[#111827]">Recent Activities</h2>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1 sm:w-60">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-xs">🔍</span>
                      <input
                        type="text"
                        placeholder="Search order, ID, game..."
                        value={dashActivitySearch}
                        onChange={(e) => setDashActivitySearch(e.target.value)}
                        className={`w-full pl-8 pr-3 py-2 text-xs ${lightInput}`}
                      />
                    </div>
                    <button
                      onClick={() => switchTab('orders')}
                      className={`px-3.5 py-2 text-xs shrink-0 ${ghostBtn}`}
                    >
                      View All →
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F8F9FB] text-[11px] font-semibold text-[#6B7280] border-b border-[#EAECEF]">
                        <th className="py-3 px-5">Activity</th>
                        <th className="py-3 px-4">Order ID</th>
                        <th className="py-3 px-4">Account / Zone</th>
                        <th className="py-3 px-4">Date &amp; Time</th>
                        <th className="py-3 px-4">Price</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F3F6] text-xs">
                      {dashRecentActivities.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-10 text-center text-[#9CA3AF]">
                            No recent activities found.
                          </td>
                        </tr>
                      ) : (
                        dashRecentActivities.map((order) => {
                          const st = getStatusMeta(order.status);
                          const dt = order.created_at ? new Date(order.created_at) : null;
                          return (
                            <tr key={order.id} className="hover:bg-[#FAFBFD] transition-colors">
                              <td className="py-3.5 px-5">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={getGameLogo(order.game_name)}
                                    alt={order.game_name}
                                    className="w-8 h-8 rounded-lg object-cover border border-[#EAECEF] shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <p className="font-bold text-[#111827] truncate max-w-[180px]">{order.item_name}</p>
                                    <p className="text-[11px] text-[#6B7280] truncate max-w-[180px]">{order.game_name}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 font-mono text-[11px] font-semibold text-[#374151]">
                                PG_{String(order.id).slice(-6)}
                              </td>
                              <td className="py-3.5 px-4">
                                <p className="font-mono text-[11px] text-[#111827]">{order.player_id}</p>
                                {order.zone_id && (
                                  <p className="font-mono text-[10px] text-[#0F7D4E] truncate max-w-[150px]">{order.zone_id}</p>
                                )}
                              </td>
                              <td className="py-3.5 px-4 whitespace-nowrap">
                                <p className="text-[#374151] font-medium">
                                  {dt ? dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                                </p>
                                <p className="text-[10px] text-[#9CA3AF]">
                                  {dt ? dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : ''}
                                </p>
                              </td>
                              <td className="py-3.5 px-4 whitespace-nowrap">
                                <p className="font-bold text-[#111827]">{Number(order.price).toLocaleString()} Ks</p>
                                <p className="text-[10px] text-[#9CA3AF] uppercase">{order.payment_method}</p>
                              </td>
                              <td className="py-3.5 px-4 whitespace-nowrap">
                                <span className={`inline-flex items-center gap-1.5 font-semibold ${st.text}`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                                  {st.label}
                                </span>
                              </td>
                              <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-1.5">
                                {order.slip_url && (
                                  <button
                                    onClick={() => setSlipPreviewUrl(order.slip_url)}
                                    className="px-2 py-1 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] text-[11px] font-semibold text-[#374151]"
                                  >
                                    Slip
                                  </button>
                                )}
                                {order.status === 'pending' && (
                                  <>
                                    <button
                                      onClick={() => approveOrderForBot(order)}
                                      className="px-2.5 py-1 rounded-lg bg-[#0F7D4E] hover:bg-[#0B663F] text-white text-[11px] font-semibold"
                                    >
                                      Auto
                                    </button>
                                    <button
                                      onClick={() => markAsDone(order.id)}
                                      className="px-2 py-1 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[11px] font-bold"
                                    >
                                      ✓
                                    </button>
                                  </>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. TRANSACTIONS / ORDERS ==================== */}
          {activeTab === 'orders' && (
            <div className={`max-w-[1280px] mx-auto overflow-hidden ${whiteCard}`}>
              <div className="p-5 border-b border-[#EAECEF] flex flex-col xl:flex-row gap-3 justify-between xl:items-center">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {['all', 'pending', 'approved', 'done', 'success', 'refunded'].map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        setOrderStatusFilter(st);
                        setOrderPage(1);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-all ${
                        orderStatusFilter === st
                          ? 'bg-[#181A1F] border-[#181A1F] text-white'
                          : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Search Email, Game, Player ID or Item..."
                    value={orderSearch}
                    onChange={(e) => {
                      setOrderSearch(e.target.value);
                      setOrderPage(1);
                    }}
                    className={`px-3.5 py-2 text-xs sm:w-64 ${lightInput}`}
                  />
                  <button
                    onClick={() => downloadCSV(filteredOrders, 'orders_export.csv')}
                    className={`px-3.5 py-2 text-xs shrink-0 ${ghostBtn}`}
                  >
                    ⬇ Export CSV
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F8F9FB] text-[11px] font-semibold text-[#6B7280] border-b border-[#EAECEF]">
                      <th className="py-3 px-5">Product / Item</th>
                      <th className="py-3 px-4">Customer &amp; ID</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F3F6] text-xs">
                    {paginatedOrders.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-10 text-center text-[#9CA3AF]">
                          No matching orders found.
                        </td>
                      </tr>
                    ) : (
                      paginatedOrders.map((order) => {
                        const st = getStatusMeta(order.status);
                        return (
                          <tr key={order.id} className="hover:bg-[#FAFBFD]">
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <img
                                  src={getGameLogo(order.game_name)}
                                  alt={order.game_name}
                                  className="w-9 h-9 rounded-xl object-cover border border-[#EAECEF] shrink-0"
                                />
                                <div>
                                  <p className="font-bold text-[#111827]">{order.item_name}</p>
                                  <p className="text-[11px] text-[#6B7280]">
                                    #{order.id} • {order.game_name}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4">
                              <p className="font-semibold text-[#111827]">{order.user_email || 'Guest User'}</p>
                              <p className="font-mono text-[11px] text-[#4B5563] mt-0.5 break-all">
                                ID: {order.player_id}
                                {order.zone_id ? <span className="text-[#0F7D4E]"> | {order.zone_id}</span> : null}
                              </p>
                              <p className="text-[10px] text-[#9CA3AF] mt-0.5">
                                {order.created_at ? new Date(order.created_at).toLocaleString() : ''}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <p className="font-extrabold text-[#111827]">{Number(order.price).toLocaleString()} Ks</p>
                              <p className="text-[10px] font-semibold text-[#6B7280] uppercase">{order.payment_method}</p>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${st.pill}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                                {st.label}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-1.5">
                              {order.slip_url && (
                                <button
                                  onClick={() => setSlipPreviewUrl(order.slip_url)}
                                  className="px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] text-xs font-semibold"
                                >
                                  🖼️ Slip
                                </button>
                              )}
                              {order.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => approveOrderForBot(order)}
                                    className="px-2.5 py-1.5 rounded-lg bg-[#0F7D4E] hover:bg-[#0B663F] text-white text-xs font-semibold"
                                  >
                                    🤖 Auto Fill
                                  </button>
                                  <button
                                    onClick={() => markAsDone(order.id)}
                                    title="Mark Done"
                                    className="px-2.5 py-1.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-bold"
                                  >
                                    ✓
                                  </button>
                                </>
                              )}
                              {order.status !== 'refunded' && (
                                <button
                                  onClick={() => refundOrder(order)}
                                  title="Refund"
                                  className="px-2.5 py-1.5 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-[#D97706] text-xs font-bold"
                                >
                                  🔙
                                </button>
                              )}
                              <button
                                onClick={() => deleteOrder(order.id)}
                                title="Delete"
                                className="px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-xs font-bold"
                              >
                                🗑️
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {totalOrderPages > 1 && (
                <div className="p-4 border-t border-[#F0F1F4] flex items-center justify-center gap-3">
                  <button
                    onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
                    disabled={orderPage === 1}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-40 ${ghostBtn}`}
                  >
                    Prev
                  </button>
                  <span className="text-xs font-semibold text-[#6B7280]">
                    Page {orderPage} of {totalOrderPages}
                  </span>
                  <button
                    onClick={() => setOrderPage((p) => Math.min(totalOrderPages, p + 1))}
                    disabled={orderPage === totalOrderPages}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-40 ${ghostBtn}`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 3. WALLET TOPUPS ==================== */}
          {activeTab === 'wallet' && (
            <div className={`max-w-[1280px] mx-auto overflow-hidden ${whiteCard}`}>
              <div className="p-5 border-b border-[#EAECEF] flex flex-col md:flex-row gap-3 justify-between md:items-center">
                <div className="flex items-center gap-1.5">
                  {['all', 'pending', 'done'].map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        setWalletStatusFilter(st);
                        setWalletPage(1);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border ${
                        walletStatusFilter === st
                          ? 'bg-[#181A1F] border-[#181A1F] text-white'
                          : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      {st === 'done' ? 'Approved' : st}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Search Email..."
                    value={walletSearch}
                    onChange={(e) => {
                      setWalletSearch(e.target.value);
                      setWalletPage(1);
                    }}
                    className={`px-3.5 py-2 text-xs flex-1 sm:w-64 ${lightInput}`}
                  />
                  <button
                    onClick={() => downloadCSV(filteredWalletTopups, 'wallet_export.csv')}
                    className={`px-3.5 py-2 text-xs shrink-0 ${ghostBtn}`}
                  >
                    ⬇ Export CSV
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#F1F3F6]">
                {paginatedWallet.map((topup) => {
                  const st = getStatusMeta(topup.status);
                  return (
                    <div key={topup.id} className="p-4 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFBFD]">
                      <div>
                        <h4 className="font-bold text-[#111827] text-sm">{topup.email}</h4>
                        <p className="text-[11px] text-[#6B7280] mt-0.5">{new Date(topup.created_at).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-extrabold text-[#0F7D4E] text-sm mr-1">
                          +{Number(topup.amount).toLocaleString()} Ks
                        </span>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${st.pill}`}>
                          {st.label}
                        </span>
                        {topup.slip_url && (
                          <button
                            onClick={() => setSlipPreviewUrl(topup.slip_url)}
                            className={`px-2.5 py-1.5 text-xs ${ghostBtn}`}
                          >
                            🖼️ Slip
                          </button>
                        )}
                        {topup.status === 'pending' && (
                          <button
                            onClick={() => approveWalletTopup(topup.id, topup.email, topup.amount)}
                            className={`px-3 py-1.5 text-xs ${emeraldBtn}`}
                          >
                            ✓ Approve
                          </button>
                        )}
                        <button
                          onClick={() => deleteWalletTopup(topup.id)}
                          className="px-2.5 py-1.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-xs font-bold"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {totalWalletPages > 1 && (
                <div className="p-4 border-t border-[#F0F1F4] flex items-center justify-center gap-3">
                  <button
                    onClick={() => setWalletPage((p) => Math.max(1, p - 1))}
                    disabled={walletPage === 1}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-40 ${ghostBtn}`}
                  >
                    Prev
                  </button>
                  <span className="text-xs font-semibold text-[#6B7280]">
                    Page {walletPage} of {totalWalletPages}
                  </span>
                  <button
                    onClick={() => setWalletPage((p) => Math.min(totalWalletPages, p + 1))}
                    disabled={walletPage === totalWalletPages}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-40 ${ghostBtn}`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 4. USERS ==================== */}
          {activeTab === 'users' && (
            <div className={`max-w-[1280px] mx-auto p-5 ${whiteCard}`}>
              <div className="flex flex-col sm:flex-row gap-3 mb-5 justify-between sm:items-center">
                <div>
                  <h2 className="text-base font-bold text-[#111827]">Registered Users</h2>
                  <p className="text-xs text-[#6B7280]">Total {filteredUsers.length} wallet accounts</p>
                </div>
                <input
                  type="text"
                  placeholder="Search User Email..."
                  value={userSearch}
                  onChange={(e) => {
                    setUserSearch(e.target.value);
                    setUserPage(1);
                  }}
                  className={`px-3.5 py-2 text-xs sm:w-72 ${lightInput}`}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {paginatedUsers.map((user, index) => (
                  <div key={user.email || index} className={`p-4 flex items-center justify-between gap-3 ${softInnerCard}`}>
                    <div className="min-w-0">
                      <p className="font-bold text-[#111827] text-xs truncate">{user.email}</p>
                      <p className="font-extrabold text-[#0F7D4E] text-base mt-1">
                        {Number(user.balance).toLocaleString()} <span className="text-[11px] font-medium text-[#6B7280]">Ks</span>
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setAdjustUser({ email: user.email, balance: Number(user.balance || 0) });
                        setAdjustAmount('');
                      }}
                      className={`px-3 py-1.5 text-xs shrink-0 ${darkBtn}`}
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
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-40 ${ghostBtn}`}
                  >
                    Prev
                  </button>
                  <span className="text-xs font-semibold text-[#6B7280]">
                    Page {userPage} of {totalUserPages}
                  </span>
                  <button
                    onClick={() => setUserPage((p) => Math.min(totalUserPages, p + 1))}
                    disabled={userPage === totalUserPages}
                    className={`px-3.5 py-1.5 text-xs disabled:opacity-40 ${ghostBtn}`}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 5. PRICES & FZR SYNC ==================== */}
          {activeTab === 'mapping' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className={`p-5 ${whiteCard}`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#EAECEF]">
                  <div>
                    <h2 className="text-base font-bold text-[#111827]">Price Management &amp; FazerCards Auto Sync</h2>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      Server ID မထပ်ဘဲ (`category__offer_id`) Item အစုံ Import / Sync နှင့် Bulk Margin တွက်ချက်ခြင်း
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={importAllFzrItems}
                      disabled={isImportingAllFzr || isSyncingFzrPrices}
                      className={`px-4 py-2.5 text-xs ${emeraldBtn}`}
                    >
                      {isImportingAllFzr ? 'Importing...' : '📥 Import All FZR'}
                    </button>
                    <button
                      onClick={syncLiveFzrPricesNow}
                      disabled={isSyncingFzrPrices || isImportingAllFzr}
                      className={`px-4 py-2.5 text-xs ${ghostBtn}`}
                    >
                      {isSyncingFzrPrices ? 'Syncing...' : '🔄 Sync Live Prices'}
                    </button>
                    <button onClick={handleSavePrices} disabled={isSaving} className={`px-5 py-2.5 text-xs ${darkBtn}`}>
                      {isSaving ? 'Saving...' : '💾 Save All Changes'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5 items-end">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Exchange Rate (MMK / USD)</label>
                    <input
                      type="number"
                      value={bulkRate}
                      onChange={(e) => setBulkRate(Number(e.target.value))}
                      className={`w-full px-3.5 py-2.5 text-sm font-bold ${lightInput}`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Profit Margin (%)</label>
                    <input
                      type="number"
                      value={bulkMargin}
                      onChange={(e) => setBulkMargin(Number(e.target.value))}
                      className={`w-full px-3.5 py-2.5 text-sm font-bold ${lightInput}`}
                    />
                  </div>
                  <button onClick={applyBulkPricing} className={`py-2.5 px-5 text-xs ${ghostBtn}`}>
                    ✨ Auto Calculate All
                  </button>
                </div>

                {priceSyncNotice && (
                  <div className="mt-4 p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs font-semibold">
                    {priceSyncNotice}
                  </div>
                )}
                {priceSyncDebug && (
                  <div className="mt-4 p-3.5 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] text-xs font-mono break-all">
                    {priceSyncDebug}
                  </div>
                )}
                {saveSuccess && (
                  <div className="mt-4 p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-bold">
                    ✅ Prices &amp; Category Groups saved successfully!
                  </div>
                )}
              </div>

              {fzrAllOffersCache.length > 0 && (
                <div className={`p-5 space-y-3 ${whiteCard}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xs font-bold uppercase text-[#0F7D4E]">
                        📋 FazerCards Live USD Price List ({fzrAllOffersCache.length} Offers)
                      </h3>
                      <p className="text-[11px] text-[#6B7280]">FazerCards ယနေ့ USD ဈေးအမှန်များ</p>
                    </div>
                    <select
                      value={fzrInspectCategory}
                      onChange={(e) => setFzrInspectCategory(e.target.value)}
                      className={`px-3.5 py-2 text-xs font-semibold ${lightInput}`}
                    >
                      {uniqueFzrCategories.map(([cid, cname]) => (
                        <option key={cid} value={cid}>
                          {cname} ({cid})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1">
                    {fzrAllOffersCache
                      .filter((o) => String(o.category_id) === String(fzrInspectCategory))
                      .map((o, idx) => (
                        <div key={`${o.offer_id}-${idx}`} className={`p-2.5 flex items-center justify-between gap-2 text-xs ${softInnerCard}`}>
                          <div className="truncate">
                            <p className="font-bold text-[#111827] truncate">{o.title}</p>
                            <p className="text-[10px] text-[#6B7280] font-mono truncate">{o.offer_id}</p>
                          </div>
                          <span className="font-bold text-[#0F7D4E] shrink-0">${Number(o.usd).toFixed(4)}</span>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              <div className={`p-5 space-y-4 ${whiteCard}`}>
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
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          priceGroupFilter === pill.id
                            ? 'bg-[#181A1F] border-[#181A1F] text-white'
                            : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:bg-[#F3F4F6]'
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
                    className={`px-3.5 py-2 text-xs w-full lg:w-72 ${lightInput}`}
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
                      <div key={categoryKey} className="border border-[#EAECEF] rounded-xl overflow-hidden bg-white">
                        <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-4 bg-[#FAFBFD]">
                          <button
                            type="button"
                            onClick={() => setExpandedCategory(isOpen ? null : categoryKey)}
                            className="text-left flex-1"
                          >
                            <h3 className="text-[#111827] font-bold text-sm">
                              {categoryNames[categoryKey] || formatCategoryDisplayName(categoryKey)}
                            </h3>
                            <p className="text-[11px] text-[#6B7280] font-mono">{categoryKey}</p>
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
                              className={`px-2.5 py-1.5 text-[11px] font-semibold ${lightInput}`}
                            >
                              <option value="game">🎮 Topup Games</option>
                              <option value="voucher">💳 Gift Card &amp; Voucher</option>
                              <option value="vpn">🛡️ VPN &amp; Apps</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => setExpandedCategory(isOpen ? null : categoryKey)}
                              className={`text-xs px-3 py-1.5 ${ghostBtn}`}
                            >
                              {items.length} items {isOpen ? '▲' : '▼'}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="p-4 border-t border-[#EAECEF] bg-white">
                            {items.length === 0 ? (
                              <p className="text-xs text-[#6B7280] text-center py-4">
                                No items in DB yet — click &quot;Import All FZR&quot; above to sync automatically.
                              </p>
                            ) : (
                              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                                {(items as any[]).map((item) => {
                                  const itemKey = `${categoryKey}::${item.id}`;
                                  const isLive = !!liveSyncedKeys[itemKey] || item.bonus === 'FZR Auto';
                                  return (
                                    <div key={item.id} className={`p-3.5 ${softInnerCard}`}>
                                      <div className="flex items-center justify-between gap-2 mb-2.5">
                                        <h4 className="text-[#111827] font-bold text-xs truncate">{item.name}</h4>
                                        {isLive ? (
                                          <span className="shrink-0 text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                                            LIVE FZR
                                          </span>
                                        ) : (
                                          <span className="shrink-0 text-[9px] font-semibold px-2 py-0.5 rounded-full bg-white text-[#6B7280] border border-[#E5E7EB]">
                                            MANUAL
                                          </span>
                                        )}
                                      </div>
                                      <div className="grid grid-cols-2 gap-2">
                                        <div>
                                          <span className="text-[10px] text-[#6B7280] block mb-1">Base USD</span>
                                          <input
                                            type="text"
                                            placeholder="USD"
                                            value={item.base_usd || ''}
                                            onChange={(e) => handlePriceChange(categoryKey, item.id, e.target.value, 'base_usd')}
                                            className={`w-full py-1.5 px-2.5 text-xs font-semibold ${lightInput}`}
                                          />
                                        </div>
                                        <div>
                                          <span className="text-[10px] text-[#6B7280] block mb-1">Sell MMK</span>
                                          <input
                                            type="text"
                                            value={item.price || ''}
                                            onChange={(e) => handlePriceChange(categoryKey, item.id, e.target.value, 'price')}
                                            className={`w-full py-1.5 px-2.5 text-[#0F7D4E] text-xs font-extrabold ${lightInput}`}
                                          />
                                        </div>
                                      </div>
                                      {categoryFzrOffers.length > 0 && (
                                        <select
                                          value={manualFzrOfferLinks[itemKey] || ''}
                                          onChange={(e) => handleLinkFzrOfferToItem(categoryKey, item.id, e.target.value)}
                                          className={`mt-2.5 w-full py-1.5 px-2.5 text-[11px] font-medium ${lightInput}`}
                                        >
                                          <option value="">
                                            {isLive ? '✓ Auto-matched FZR Offer' : 'Link FZR Offer manually...'}
                                          </option>
                                          {categoryFzrOffers.map((fo, i) => {
                                            const val = `${String(fo.category_id).toLowerCase()}::${String(fo.offer_id).toLowerCase()}`;
                                            return (
                                              <option key={`${val}-${i}`} value={val}>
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
            <div className={`p-6 max-w-3xl mx-auto ${whiteCard}`}>
              <h2 className="text-base font-bold text-[#111827] mb-5">Profit &amp; Margin Calculator</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`space-y-4 p-5 ${softInnerCard}`}>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B7280] uppercase mb-1.5">Exchange Rate (Ks)</label>
                    <input
                      type="number"
                      value={calcRate}
                      onChange={(e) => setCalcRate(Number(e.target.value))}
                      className={`w-full px-3.5 py-2.5 text-base font-bold ${lightInput}`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B7280] uppercase mb-1.5">Base Cost in USD ($)</label>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={calcUsd}
                      onChange={(e) => setCalcUsd(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base font-bold ${lightInput}`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B7280] uppercase mb-1.5">Selling Price in MMK (Ks)</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={calcSell}
                      onChange={(e) => setCalcSell(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-base font-bold ${lightInput}`}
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
                        <div className={`p-5 ${softInnerCard}`}>
                          <p className="text-[11px] font-bold text-[#6B7280] uppercase">Base Cost (အရင်း)</p>
                          <p className="text-2xl font-extrabold text-[#111827] mt-1">
                            {costMmk > 0 ? costMmk.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} Ks
                          </p>
                        </div>
                        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#128A56] to-[#064328] text-white shadow-md">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] font-bold text-emerald-100 uppercase">Net Profit (အမြတ်ငွေ)</p>
                            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-white text-[#0F7D4E]">
                              {pct}%
                            </span>
                          </div>
                          <p className="text-3xl font-extrabold mt-1.5">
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
            <div className={`p-6 max-w-2xl mx-auto ${whiteCard}`}>
              <h2 className="text-base font-bold text-[#111827] mb-5">Send Broadcast Announcement</h2>
              <form onSubmit={handleSendAnnouncement} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Title</label>
                  <input
                    type="text"
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                    placeholder="Message Title"
                    className={`w-full px-4 py-2.5 text-sm font-semibold ${lightInput}`}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAnnType('promo')}
                    className={`py-2.5 rounded-xl border text-xs font-bold ${
                      annType === 'promo'
                        ? 'bg-[#FFFBEB] border-[#F59E0B] text-[#B45309]'
                        : 'bg-white border-[#E5E7EB] text-[#6B7280]'
                    }`}
                  >
                    🎁 Promotion
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnnType('system')}
                    className={`py-2.5 rounded-xl border text-xs font-bold ${
                      annType === 'system'
                        ? 'bg-[#ECFDF5] border-[#0F7D4E] text-[#0F7D4E]'
                        : 'bg-white border-[#E5E7EB] text-[#6B7280]'
                    }`}
                  >
                    ℹ️ System Update
                  </button>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Message</label>
                  <textarea
                    value={annMessage}
                    onChange={(e) => setAnnMessage(e.target.value)}
                    placeholder="Detailed Message..."
                    rows={5}
                    className={`w-full px-4 py-3 text-sm ${lightInput}`}
                    required
                  />
                </div>
                <button type="submit" disabled={isSendingAnn} className={`w-full py-3 text-sm ${emeraldBtn}`}>
                  {isSendingAnn ? 'Sending...' : '📢 Send Broadcast Now'}
                </button>
              </form>
            </div>
          )}

          {/* ==================== 8. JCPLAY AUTO ==================== */}
          {activeTab === 'jcplay' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#128A56] to-[#064328] text-white shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-emerald-100">JCPlay Balance (USD)</p>
                  <p className="text-3xl font-extrabold mt-1.5">
                    {jcBalanceUsd !== null ? `$${jcBalanceUsd.toFixed(3)}` : '---'}
                  </p>
                </div>
                <div className={`p-5 ${whiteCard}`}>
                  <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Rate (MMK / USD)</label>
                  <input
                    type="number"
                    value={jcRateMmk}
                    onChange={(e) => setJcRateMmk(Number(e.target.value) || 4500)}
                    className={`w-full px-3.5 py-2 text-sm font-bold ${lightInput}`}
                  />
                </div>
                <div className={`p-5 ${whiteCard}`}>
                  <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Profit Margin (%)</label>
                  <input
                    type="number"
                    value={jcProfitPct}
                    onChange={(e) => setJcProfitPct(Number(e.target.value) || 0)}
                    className={`w-full px-3.5 py-2 text-sm font-bold ${lightInput}`}
                  />
                </div>
              </div>

              {jcStatusMsg && (
                <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-semibold text-[#065F46]">
                  {jcStatusMsg}
                </div>
              )}

              <div className={`p-5 space-y-4 ${whiteCard}`}>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="flex-1">
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">JCPlay Product Code</label>
                    <select
                      value={jcSelectedProduct}
                      onChange={(e) => {
                        setJcSelectedProduct(e.target.value);
                        fetchJcplayData(e.target.value);
                      }}
                      className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}
                    >
                      <option value="smileonecode">smileonecode (Smile One Code)</option>
                      <option value="smilecoinbr">smilecoinbr (Smile Coin BR)</option>
                      <option value="smilecoinph">smilecoinph (Smile Coin PH)</option>
                      <option value="smilecoinru">smilecoinru (Smile Coin RU)</option>
                      <option value="hokbr">hokbr (Honor of Kings BR)</option>
                      <option value="pubgmobileph">pubgmobileph (PUBG Mobile PH)</option>
                    </select>
                  </div>
                  <button
                    onClick={() => fetchJcplayData()}
                    disabled={jcLoadingPrices}
                    className={`px-4 py-2.5 text-xs shrink-0 ${ghostBtn}`}
                  >
                    {jcLoadingPrices ? 'Loading...' : '🔄 Refresh Prices'}
                  </button>
                </div>

                {jcLoadingPrices ? (
                  <div className="text-center py-8 text-xs font-semibold text-[#0F7D4E]">Loading live JCPlay items...</div>
                ) : jcProducts.length === 0 ? (
                  <div className="text-center py-8 text-xs text-[#6B7280]">Item မတွေ့ပါ — Refresh နှိပ်၍ စစ်ဆေးပါ။</div>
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
                              ? 'bg-[#ECFDF5] border-[#0F7D4E]'
                              : 'bg-[#F8F9FB] border-[#ECEEF2] hover:border-[#D1D5DB]'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <span className="text-xs font-bold text-[#111827]">{p.spu}</span>
                            <span className="text-[11px] font-mono text-[#0F7D4E] font-bold">${costUsd.toFixed(3)}</span>
                          </div>
                          <div className="mt-2 pt-2 border-t border-[#E5E7EB] flex justify-between text-[11px]">
                            <span className="text-[#6B7280]">
                              Sell: <strong className="text-[#111827]">{sellMmk.toLocaleString()} Ks</strong>
                            </span>
                            <span className="text-[#059669] font-bold">+{profitMmk.toLocaleString()} Ks</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <form onSubmit={handleJcplayDirectOrder} className={`p-5 space-y-4 ${whiteCard}`}>
                  <h3 className="text-sm font-bold text-[#111827]">🎟️ Direct Code Generator</h3>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1">Package</label>
                    <select
                      value={jcSelectedPkgId}
                      onChange={(e) => setJcSelectedPkgId(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}
                    >
                      {jcProducts.map((p: any) => (
                        <option key={p.id} value={String(p.id)}>
                          {p.spu} (${Number(p.price || 0).toFixed(3)})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1">Note / Account Info</label>
                    <input
                      type="text"
                      value={jcAccountInfo}
                      onChange={(e) => setJcAccountInfo(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}
                    />
                  </div>
                  <button type="submit" disabled={jcOrdering || !jcSelectedPkgId} className={`w-full py-3 text-xs ${emeraldBtn}`}>
                    {jcOrdering ? 'Buying & Generating Code...' : 'Buy Now & Get Code'}
                  </button>

                  {jcIssuedCodes.length > 0 && (
                    <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-2">
                      <p className="text-[10px] font-bold uppercase text-[#059669]">Issued Voucher Code</p>
                      {jcIssuedCodes.map((code, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-white border border-[#D1FAE5] font-mono text-xs font-extrabold text-[#111827] select-all break-all">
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
                          className={`px-3 py-1.5 text-xs ${emeraldBtn}`}
                        >
                          {jcCopied ? 'Copied ✓' : 'Copy Code'}
                        </button>
                        {jcLastOrderId && <span className="text-[11px] font-mono text-[#6B7280]">ID: {jcLastOrderId}</span>}
                      </div>
                    </div>
                  )}
                </form>

                <div className={`p-5 space-y-4 ${whiteCard}`}>
                  <h3 className="text-sm font-bold text-[#111827]">🔍 Query JCPlay Order Status</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="JCPlay Order ID ထည့်ပါ"
                      value={jcQueryOrderId}
                      onChange={(e) => setJcQueryOrderId(e.target.value)}
                      className={`flex-1 px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}
                    />
                    <button type="button" onClick={handleJcplayQueryOrder} className={`px-4 py-2.5 text-xs ${darkBtn}`}>
                      Query
                    </button>
                  </div>
                  {jcQueryResult && (
                    <pre className="p-3.5 rounded-xl bg-[#F8F9FB] border border-[#E5E7EB] text-[11px] font-mono text-[#111827] overflow-x-auto max-h-64">
                      {JSON.stringify(jcQueryResult, null, 2)}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 9. FAZERCARDS AUTO ==================== */}
          {activeTab === 'fzr' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#128A56] to-[#064328] text-white shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-emerald-100">FazerCards Balance (USD)</p>
                  <p className="text-3xl font-extrabold mt-1.5">
                    {fzrBalanceUsd !== null ? `$${fzrBalanceUsd.toFixed(3)}` : '---'}
                  </p>
                </div>
                <div className={`p-5 flex items-center justify-between gap-4 ${whiteCard}`}>
                  <div>
                    <p className="text-sm font-bold text-[#111827]">FazerCards Live API</p>
                    <p className="text-xs text-[#6B7280] mt-1">
                      {fzrBalanceUsd !== null
                        ? 'Connected and balance synced.'
                        : 'Click Refresh to pull balance & categories.'}
                    </p>
                  </div>
                  <button
                    onClick={fetchFzrCatalog}
                    disabled={fzrLoadingCatalog}
                    className={`px-4 py-2.5 text-xs shrink-0 ${ghostBtn}`}
                  >
                    {fzrLoadingCatalog ? 'Loading...' : '🔄 Refresh'}
                  </button>
                </div>
              </div>

              {fzrStatusMsg && (
                <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-semibold text-[#065F46]">
                  {fzrStatusMsg}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <form onSubmit={handleFzrAutoOrder} className={`p-5 space-y-4 ${whiteCard}`}>
                  <h3 className="text-sm font-bold text-[#111827]">⚡ Direct Admin Top-up Order</h3>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1">category_id</label>
                    {fzrCategories.length > 0 ? (
                      <select
                        value={fzrCategoryId}
                        onChange={(e) => {
                          setFzrCategoryId(e.target.value);
                          fetchFzrOffers(e.target.value);
                        }}
                        className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}
                      >
                        {fzrCategories.map((c: any, idx: number) => {
                          const cid = String(c.category_id || c.id || idx);
                          return (
                            <option key={cid} value={cid}>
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
                        className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1">offer_id</label>
                    {fzrOffers.length > 0 ? (
                      <select
                        value={fzrOfferId}
                        onChange={(e) => setFzrOfferId(e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}
                      >
                        {fzrOffers.map((o: any, idx: number) => {
                          const oid = String(o.offer_id || o.id || idx);
                          return (
                            <option key={oid} value={oid}>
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
                        className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}
                      />
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#6B7280] mb-1">Player ID</label>
                      <input
                        type="text"
                        placeholder="Player ID"
                        value={fzrField1}
                        onChange={(e) => setFzrField1(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-semibold ${lightInput}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#6B7280] mb-1">Server / Zone</label>
                      <input
                        type="text"
                        placeholder="Zone ID"
                        value={fzrField2}
                        onChange={(e) => setFzrField2(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-semibold ${lightInput}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#6B7280] mb-1">Extra (Opt)</label>
                      <input
                        type="text"
                        placeholder="Optional"
                        value={fzrField3}
                        onChange={(e) => setFzrField3(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-semibold ${lightInput}`}
                      />
                    </div>
                  </div>

                  <button type="submit" disabled={fzrOrdering} className={`w-full py-3 text-xs ${emeraldBtn}`}>
                    {fzrOrdering ? 'Submitting Order...' : 'Submit Auto Top-up Order'}
                  </button>

                  {fzrOrderResult && (
                    <pre className="p-3.5 rounded-xl bg-[#F8F9FB] border border-[#E5E7EB] text-[11px] font-mono text-[#111827] overflow-x-auto max-h-60">
                      {JSON.stringify(fzrOrderResult, null, 2)}
                    </pre>
                  )}
                </form>

                <div className={`p-5 space-y-4 ${whiteCard}`}>
                  <h3 className="text-sm font-bold text-[#111827]">🔍 Query FazerCards Order Status</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Order ID ထည့်ပါ"
                      value={fzrQueryOrderId}
                      onChange={(e) => setFzrQueryOrderId(e.target.value)}
                      className={`flex-1 px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}
                    />
                    <button type="button" onClick={handleFzrQueryOrder} className={`px-4 py-2.5 text-xs ${darkBtn}`}>
                      Query
                    </button>
                  </div>
                  {fzrQueryResult && (
                    <pre className="p-3.5 rounded-xl bg-[#F8F9FB] border border-[#E5E7EB] text-[11px] font-mono text-[#111827] overflow-x-auto max-h-64">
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
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full bg-white border border-[#EAECEF] rounded-2xl p-3 space-y-3 shadow-2xl"
          >
            <img src={slipPreviewUrl} alt="Receipt Slip" className="w-full max-h-[72vh] object-contain rounded-xl bg-[#F8F9FB]" />
            <div className="grid grid-cols-2 gap-2">
              <a
                href={slipPreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`py-2.5 text-center text-xs ${ghostBtn}`}
              >
                Open Original ↗
              </a>
              <button onClick={() => setSlipPreviewUrl(null)} className={`py-2.5 text-xs ${darkBtn}`}>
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
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-sm w-full bg-white border border-[#EAECEF] rounded-2xl p-5 space-y-4 shadow-2xl"
          >
            <div>
              <h3 className="text-sm font-extrabold text-[#111827]">Adjust User Wallet</h3>
              <p className="text-xs text-[#6B7280] truncate mt-0.5">{adjustUser.email}</p>
              <p className="text-sm font-extrabold text-[#0F7D4E] mt-1">
                Current: {adjustUser.balance.toLocaleString()} Ks
              </p>
            </div>
            <input
              type="number"
              placeholder="Amount (Ks)"
              value={adjustAmount}
              onChange={(e) => setAdjustAmount(e.target.value)}
              className={`w-full px-3.5 py-2.5 text-sm font-bold ${lightInput}`}
            />
            <div className="grid grid-cols-2 gap-2.5">
              <button
                disabled={isAdjustingWallet}
                onClick={() => handleManualWalletAdjust('add')}
                className={`py-2.5 text-xs ${emeraldBtn}`}
              >
                + Add Balance
              </button>
              <button
                disabled={isAdjustingWallet}
                onClick={() => handleManualWalletAdjust('sub')}
                className="py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold"
              >
                - Deduct
              </button>
            </div>
            <button onClick={() => setAdjustUser(null)} className={`w-full py-2 text-xs ${ghostBtn}`}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}