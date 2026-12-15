'use client';

import React, { useState, useEffect, useMemo } from 'react';

type CategoryGroup = 'game' | 'voucher' | 'vpn';
type AdminTab =
  | 'dashboard'
  | 'orders'
  | 'wallet'
  | 'users'
  | 'mapping'
  | 'store'
  | 'security'
  | 'calculator'
  | 'announcements'
  | 'jcplay'
  | 'fzr';

interface StoreSettings {
  maintenance_mode: boolean;
  maintenance_message: string;
  kpay_name: string;
  kpay_phone: string;
  kpay_qr: string;
  wave_name: string;
  wave_phone: string;
  wave_qr: string;
  out_of_stock_ids: string[];
}

const DEFAULT_STORE_SETTINGS: StoreSettings = {
  maintenance_mode: false,
  maintenance_message: 'á€†á€­á€¯á€„á€ºá€…á€”á€…á€º á€á€±á€á€¹á€á€•á€¼á€¯á€•á€¼á€„á€ºá€”á€±á€•á€«á€žá€Šá€ºá‹ á€™á€€á€¼á€¬á€™á€® á€•á€¼á€”á€ºá€œá€Šá€ºá€–á€½á€„á€·á€ºá€œá€¾á€…á€ºá€•á€«á€™á€Šá€ºá‹',
  kpay_name: 'U Ye Paing Oo',
  kpay_phone: '',
  kpay_qr: '',
  wave_name: 'U Ye Paing Oo',
  wave_phone: '',
  wave_qr: '',
  out_of_stock_ids: [],
};

function detectCategoryGroup(slug: string, title = ''): CategoryGroup {
  const s = `${slug} ${title}`.toLowerCase();
  if (/(vpn|express|jumpjump|nord|surfshark|capcut|spotify|youtube|canva)/.test(s)) return 'vpn';
  if (/(gift|voucher|card|itunes|app_store|app store|google_play|google play|netflix|roblox|robux|minecraft|minecoin|discord|telegram|smile|steam|razer|psn|playstation|xbox)/.test(s)) {
    return 'voucher';
  }
  return 'game';
}

function stripCategoryPrefix(cat: string, id: string): string {
  const cleanId = String(id || '').trim();
  const prefix = `${cat}__`;
  return cleanId.startsWith(prefix) ? cleanId.slice(prefix.length) : cleanId;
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

// Design Tokens (OripioFin Light Green)
const whiteCard = 'bg-white border border-[#EAECEF] rounded-2xl shadow-[0_1px_3px_rgba(16,24,40,0.04)]';
const softInnerCard = 'bg-[#F8F9FB] border border-[#ECEEF2] rounded-xl';
const lightInput = 'bg-white border border-[#E2E6EC] rounded-xl text-[#111827] placeholder-[#9CA3AF] focus:border-[#0F7D4E] focus:ring-2 focus:ring-[#0F7D4E]/15 outline-none transition-all';
const emeraldBtn = 'bg-[#0F7D4E] hover:bg-[#0B663F] text-white font-semibold rounded-xl shadow-sm transition-all active:scale-[0.98] disabled:opacity-50';
const darkBtn = 'bg-gradient-to-r from-[#181A1F] to-[#2B2F38] hover:opacity-95 text-white font-semibold rounded-xl shadow-sm transition-all active:scale-[0.98] disabled:opacity-50';
const ghostBtn = 'bg-white hover:bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB] font-semibold rounded-xl transition-all';

function getStatusMeta(status: string) {
  const s = String(status || '').toLowerCase();
  if (s === 'done' || s === 'success') return { label: 'Completed', dot: 'bg-[#10B981]', text: 'text-[#059669]', pill: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]' };
  if (s === 'pending') return { label: 'Pending', dot: 'bg-[#F59E0B]', text: 'text-[#D97706]', pill: 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]' };
  if (s === 'approved') return { label: 'In Progress', dot: 'bg-[#3B82F6]', text: 'text-[#2563EB]', pill: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]' };
  if (s === 'refunded') return { label: 'Refunded', dot: 'bg-[#6366F1]', text: 'text-[#4F46E5]', pill: 'bg-[#EEF2FF] text-[#4F46E5] border-[#C7D2FE]' };
  return { label: status || 'Failed', dot: 'bg-[#EF4444]', text: 'text-[#DC2626]', pill: 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]' };
}

function normalizeLabel(s: string) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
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
    const unit = idPlus[3].replace(/s$/, '');
    sigs.add(`${Number(idPlus[1]) + Number(idPlus[2])}_${unit}`);
    sigs.add(`${Number(idPlus[1])}_${unit}`);
  }
  const titlePlus = lower.match(/(\d+)\s*(?:diamonds?|crystals?|uc|stars?)?\s*\+\s*(\d+)/);
  if (titlePlus) {
    const unit = lower.includes('crystal') ? 'crystal' : lower.includes('uc') ? 'uc' : lower.includes('star') ? 'star' : 'diamond';
    sigs.add(`${Number(titlePlus[1]) + Number(titlePlus[2])}_${unit}`);
    sigs.add(`${Number(titlePlus[1])}_${unit}`);
  }
  const singleNum = lower.match(/(\d+)\s*[_\s-]*(diamonds?|uc|stars?|robux|minecoins?|fc\s*points?|usd|idr|brl)/);
  if (singleNum) sigs.add(`${Number(singleNum[1])}_${singleNum[2].replace(/\s+/g, '').replace(/s$/, '')}`);
  const brlPrefix = lower.match(/brl\s*[_\s-]*(\d+)/);
  if (brlPrefix) sigs.add(`${Number(brlPrefix[1])}_brl`);
  return Array.from(sigs);
}

function formatCategoryDisplayName(slug: string) {
  return String(slug || '').replace(/[_-]+/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function formatCompactMmk(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}k`;
  return String(Math.round(n));
}

export default function AdminPanel() {
  const [authChecking, setAuthChecking] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState('Admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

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

  // Feature 3: Slip Duplicate & AI Checker State
  const [slipModal, setSlipModal] = useState<{
    url: string;
    orderId?: string;
    walletId?: string;
    expectedAmount?: number;
  } | null>(null);
  const [slipCheckLoading, setSlipCheckLoading] = useState(false);
  const [slipCheckResult, setSlipCheckResult] = useState<any>(null);
  const [manualSlipRef, setManualSlipRef] = useState('');
  const [manualSlipProvider, setManualSlipProvider] = useState('KBZPay');
  const [slipSaveMsg, setSlipSaveMsg] = useState('');
  const [verifiedSlips, setVerifiedSlips] = useState<any[]>([]);

  // Feature 4: Security Audit Log & Blacklist State
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [blacklist, setBlacklist] = useState<any[]>([]);
  const [banInput, setBanInput] = useState('');
  const [banType, setBanType] = useState<'email' | 'player_id'>('email');
  const [banReason, setBanReason] = useState('');
  const [auditSearch, setAuditSearch] = useState('');

  // Feature 5: Storefront Quick Controls & Promo Codes State
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(DEFAULT_STORE_SETTINGS);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState('');
  const [promoCodes, setPromoCodes] = useState<any[]>([]);
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoType, setNewPromoType] = useState<'flat' | 'percent'>('flat');
  const [newPromoVal, setNewPromoVal] = useState('500');
  const [newPromoMin, setNewPromoMin] = useState('5000');
  const [newPromoMax, setNewPromoMax] = useState('50');

  const [chartMode, setChartMode] = useState<'daily' | 'monthly'>('monthly');
  const [hoveredBarIdx, setHoveredBarIdx] = useState<number | null>(null);
  const [dashActivitySearch, setDashActivitySearch] = useState('');

  const [adjustUser, setAdjustUser] = useState<{ email: string; balance: number } | null>(null);
  const [adjustAmount, setAdjustAmount] = useState('');
  const [isAdjustingWallet, setIsAdjustingWallet] = useState(false);

  // JCPlay States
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

  // FazerCards States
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

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/admin/auth', { credentials: 'same-origin' });
        const data = await res.json();
        if (res.ok && data?.authenticated) {
          setIsLoggedIn(true);
          if (data.username) setLoggedInUser(data.username);
        }
      } catch {}
      setAuthChecking(false);
    };
    checkSession();
  }, []);

  useEffect(() => {
    try {
      const savedLinks = localStorage.getItem('painggyi_fzr_manual_links');
      if (savedLinks) setManualFzrOfferLinks(JSON.parse(savedLinks));
    } catch {}
  }, []);

  const adminMutation = async (payload: Record<string, any>) => {
    const res = await fetch('/api/admin/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(payload),
    });
    if (res.status === 401) {
      setIsLoggedIn(false);
      throw new Error('Session expired. Please log in again.');
    }
    const data = await res.json();
    if (!res.ok || !data?.ok) throw new Error(data?.error || `HTTP ${res.status}`);
    return data;
  };

  const applyPricesData = (data: any[]) => {
    if (!data || data.length === 0) return;
    const updatedPrices: Record<string, any[]> = JSON.parse(JSON.stringify(initialGamePrices));
    const nextLiveMap: Record<string, boolean> = {};
    let loadedGroups: Record<string, CategoryGroup> = {};

    data.forEach((dbItem: any) => {
      if (dbItem.id === '__pricing_config__') {
        if (Number(dbItem.price) > 0) setBulkRate(Number(dbItem.price));
        if (dbItem.base_usd !== undefined && dbItem.base_usd !== null) setBulkMargin(Number(dbItem.base_usd));
        if (String(dbItem.bonus || '').includes('auto_import_fzr')) setAutoImportFzrEnabled(true);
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
      if (!updatedPrices[cat]) updatedPrices[cat] = [];

      const rawDbOffer = String(dbItem.offer_id || stripCategoryPrefix(cat, String(dbItem.id)));
      const index = updatedPrices[cat].findIndex(
        (i: any) => String(i.id) === String(dbItem.id) || stripCategoryPrefix(cat, String(i.id)) === rawDbOffer
      );
      if (index !== -1) {
        updatedPrices[cat][index] = {
          ...updatedPrices[cat][index],
          id: dbItem.id,
          offer_id: rawDbOffer,
          price: dbItem.price,
          name: dbItem.name || updatedPrices[cat][index].name,
          bonus: dbItem.bonus || updatedPrices[cat][index].bonus,
          base_usd: dbItem.base_usd > 0 ? dbItem.base_usd : updatedPrices[cat][index].base_usd,
        };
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
      if (String(dbItem.bonus || '') === 'FZR Auto') nextLiveMap[`${cat}::${dbItem.id}`] = true;
    });

    setGamePrices(updatedPrices);
    setCategoryGroups(loadedGroups);
    setLiveSyncedKeys((prev) => ({ ...prev, ...nextLiveMap }));
  };

  const fetchScopedData = async (
    scope: 'all' | 'orders' | 'wallet' | 'users' | 'prices' | 'security' | 'store' = 'all'
  ) => {
    try {
      const res = await fetch(`/api/admin/data?scope=${scope}`, { credentials: 'same-origin' });
      if (res.status === 401) {
        setIsLoggedIn(false);
        return;
      }
      const data = await res.json();
      if (!res.ok || !data?.ok) return;

      if (Array.isArray(data.orders)) setOrders(data.orders);
      if (Array.isArray(data.walletTopups)) setWalletTopups(data.walletTopups);
      if (Array.isArray(data.users)) setUsersList(data.users);
      if (Array.isArray(data.prices)) applyPricesData(data.prices);
      if (Array.isArray(data.auditLogs)) setAuditLogs(data.auditLogs);
      if (Array.isArray(data.blacklist)) setBlacklist(data.blacklist);
      if (Array.isArray(data.verifiedSlips)) setVerifiedSlips(data.verifiedSlips);
      if (Array.isArray(data.promoCodes)) setPromoCodes(data.promoCodes);
      if (data.storeSettings) setStoreSettings({ ...DEFAULT_STORE_SETTINGS, ...data.storeSettings });
    } catch (err) {
      console.error('Admin fetch error:', err);
    }
  };

  const fetchOrders = () => fetchScopedData('orders');
  const fetchWalletTopups = () => fetchScopedData('wallet');
  const fetchUsers = () => fetchScopedData('users');
  const fetchSecurity = () => fetchScopedData('security');
  const fetchStore = () => fetchScopedData('store');

  const fetchFzrBalance = async () => {
    try {
      const res = await fetch('/api?action=balance', { credentials: 'same-origin' });
      const data = await res.json();
      if (res.ok && data?.ok !== false) {
        const rawBal = data?.balance ?? data?.data?.balance ?? data?.data?.usd_balance ?? data?.data?.usd ?? data?.usd ?? data?.credit;
        if (rawBal !== undefined && rawBal !== null && !Number.isNaN(Number(rawBal))) setFzrBalanceUsd(Number(rawBal));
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
        setJcStatusMsg(data.error || 'JCPlay Live data á€†á€½á€²á€šá€°á á€™á€›á€•á€«á‹');
        return;
      }
      const points = Number(data?.pointsRes?.data?.smile_points ?? data?.pointsRes?.smile_points ?? 0);
      setJcBalanceUsd(points);
      const list = data?.listRes?.data?.product || [];
      setJcProducts(list);
      setJcSelectedPkgId(list.length > 0 ? String(list[0].id) : '');
    } catch (err: any) {
      setJcStatusMsg('Error: ' + err.message);
    } finally {
      setJcLoadingPrices(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchScopedData('all');
      fetchFzrBalance();
      fetchJcplayData('smileonecode');
    }
  }, [isLoggedIn]);

  // ==================== FEATURE 1: REAL NET PROFIT ENGINE ====================
  const itemCostLookup = useMemo(() => {
    const map = new Map<string, number>();
    Object.values(gamePrices).forEach((items) => {
      (items as any[]).forEach((it) => {
        const usd = Number(it.base_usd || 0);
        if (usd > 0) {
          const normName = normalizeLabel(it.name || '');
          if (normName && !map.has(normName)) map.set(normName, usd);
        }
      });
    });
    return map;
  }, [gamePrices]);

  const computeOrderEconomics = (order: any) => {
    const sell = Number(order.price) || 0;
    if (Number(order.cost_mmk) > 0) {
      const cost = Number(order.cost_mmk);
      return { sell, cost, profit: sell - cost, exact: true };
    }
    const matchedUsd = itemCostLookup.get(normalizeLabel(order.item_name || ''));
    if (matchedUsd && matchedUsd > 0) {
      const cost = Math.round(matchedUsd * bulkRate);
      return { sell, cost, profit: sell - cost, exact: true };
    }
    // Fallback estimation from configured margin
    const safeMargin = Math.max(0, Number(bulkMargin) || 10);
    const estCost = Math.round(sell / (1 + safeMargin / 100));
    return { sell, cost: estCost, profit: sell - estCost, exact: false };
  };

  const stats = useMemo(() => {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

    let todaySales = 0,
      monthSales = 0,
      totalSales = 0,
      todayProfit = 0,
      monthProfit = 0,
      totalProfit = 0,
      pendingOrders = 0,
      doneOrdersCount = 0;

    const gameProfitMap: Record<string, { revenue: number; profit: number; count: number }> = {};

    orders.forEach((order) => {
      const t = new Date(order.created_at).getTime();
      if (order.status === 'pending') pendingOrders++;
      else if (order.status === 'done' || order.status === 'success') {
        doneOrdersCount++;
        const econ = computeOrderEconomics(order);
        totalSales += econ.sell;
        totalProfit += econ.profit;
        if (t >= startOfToday) {
          todaySales += econ.sell;
          todayProfit += econ.profit;
        }
        if (t >= startOfMonth) {
          monthSales += econ.sell;
          monthProfit += econ.profit;
        }
        const gName = order.game_name || 'Unknown';
        if (!gameProfitMap[gName]) gameProfitMap[gName] = { revenue: 0, profit: 0, count: 0 };
        gameProfitMap[gName].revenue += econ.sell;
        gameProfitMap[gName].profit += econ.profit;
        gameProfitMap[gName].count += 1;
      }
    });

    const topProfitGames = Object.entries(gameProfitMap)
      .map(([name, v]) => ({ name, ...v }))
      .sort((a, b) => b.profit - a.profit)
      .slice(0, 4);

    const totalWalletAmount = walletTopups
      .filter((w) => w.status === 'done')
      .reduce((s, w) => s + (Number(w.amount) || 0), 0);
    const pendingWallets = walletTopups.filter((w) => w.status === 'pending').length;
    const completionRate = orders.length > 0 ? Math.round((doneOrdersCount / orders.length) * 100) : 0;
    const avgMarginPct = totalSales > 0 ? ((totalProfit / totalSales) * 100).toFixed(1) : '0.0';

    return {
      todaySales,
      monthSales,
      totalSales,
      todayProfit,
      monthProfit,
      totalProfit,
      avgMarginPct,
      pendingOrders,
      pendingWallets,
      totalWalletAmount,
      topGame: topProfitGames[0]?.name || 'N/A',
      topProfitGames,
      completionRate,
      doneOrdersCount,
      totalOrdersCount: orders.length,
    };
  }, [orders, walletTopups, itemCostLookup, bulkRate, bulkMargin]);

  const cashFlowBars = useMemo(() => {
    const now = new Date();
    const completedOrders = orders.filter((o) => o.status === 'done' || o.status === 'success');

    if (chartMode === 'daily') {
      const days: { label: string; fullLabel: string; total: number; profit: number; count: number }[] = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        const dayEnd = dayStart + 86400000;
        let total = 0, profit = 0, count = 0;
        completedOrders.forEach((o) => {
          const t = new Date(o.created_at).getTime();
          if (t >= dayStart && t < dayEnd) {
            const econ = computeOrderEconomics(o);
            total += econ.sell;
            profit += econ.profit;
            count++;
          }
        });
        days.push({
          label: d.toLocaleDateString('en-US', { weekday: 'short' }),
          fullLabel: d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          total,
          profit,
          count,
        });
      }
      return days;
    }

    const months: { label: string; fullLabel: string; total: number; profit: number; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const m = d.getMonth();
      const y = d.getFullYear();
      let total = 0, profit = 0, count = 0;
      completedOrders.forEach((o) => {
        const od = new Date(o.created_at);
        if (od.getMonth() === m && od.getFullYear() === y) {
          const econ = computeOrderEconomics(o);
          total += econ.sell;
          profit += econ.profit;
          count++;
        }
      });
      months.push({
        label: d.toLocaleDateString('en-US', { month: 'short' }),
        fullLabel: d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        total,
        profit,
        count,
      });
    }
    return months;
  }, [orders, chartMode, itemCostLookup, bulkRate, bulkMargin]);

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

  // ==================== FEATURE 3: SLIP CHECKER ACTIONS ====================
  const openSlipChecker = (url: string, meta?: { orderId?: string; walletId?: string; expectedAmount?: number }) => {
    setSlipModal({ url, ...meta });
    setSlipCheckResult(null);
    setManualSlipRef('');
    setSlipSaveMsg('');
  };

  const runSlipCheck = async (useManual = false) => {
    if (!slipModal) return;
    if (useManual && !manualSlipRef.trim()) return alert('Ref ID á€‘á€Šá€·á€ºá€•á€«á‹');
    setSlipCheckLoading(true);
    setSlipCheckResult(null);
    setSlipSaveMsg('');
    try {
      const res = await fetch('/api/admin/check-slip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          slip_url: slipModal.url,
          manual_ref_id: useManual ? manualSlipRef.trim() : '',
          order_id: slipModal.orderId,
          wallet_id: slipModal.walletId,
        }),
      });
      const data = await res.json();
      setSlipCheckResult(data);
      if (data?.extracted?.ref_id) setManualSlipRef(data.extracted.ref_id);
      if (data?.extracted?.provider && data.extracted.provider !== 'Unknown') setManualSlipProvider(data.extracted.provider);
    } catch (err: any) {
      setSlipCheckResult({ ok: false, error: err.message });
    } finally {
      setSlipCheckLoading(false);
    }
  };

  const saveVerifiedSlipRef = async () => {
    if (!manualSlipRef.trim()) return alert('Ref ID á€‘á€Šá€·á€ºá€•á€«á‹');
    setSlipSaveMsg('');
    try {
      await adminMutation({
        action: 'register_slip_ref',
        ref_id: manualSlipRef.trim(),
        provider: manualSlipProvider,
        amount: slipCheckResult?.extracted?.amount || slipModal?.expectedAmount || 0,
        order_id: slipModal?.orderId || null,
        wallet_id: slipModal?.walletId || null,
        slip_url: slipModal?.url || null,
      });
      setSlipSaveMsg('âœ… Ref ID á€€á€­á€¯ Verified Database á€‘á€² á€™á€¾á€á€ºá€á€™á€ºá€¸á€á€„á€ºá€•á€¼á€®á€¸á€•á€«á€•á€¼á€® (á€”á€±á€¬á€€á€ºá€‘á€•á€º á€•á€¼á€”á€ºá€žá€¯á€¶á€¸á€œá€»á€¾á€„á€º Duplicate á€•á€¼á€•á€«á€™á€Šá€º)á‹');
      fetchSecurity();
    } catch (err: any) {
      setSlipSaveMsg('âŒ ' + err.message);
    }
  };

  // ==================== FEATURE 4: BLACKLIST ACTIONS ====================
  const bannedSet = useMemo(() => {
    const s = new Set<string>();
    blacklist.forEach((b) => s.add(String(b.identifier || '').toLowerCase()));
    return s;
  }, [blacklist]);

  const handleAddBan = async (e?: React.FormEvent, quickIdentifier?: string, quickType: 'email' | 'player_id' = 'email') => {
    if (e) e.preventDefault();
    const target = (quickIdentifier ?? banInput).trim().toLowerCase();
    if (!target) return alert('Email á€žá€­á€¯á€·á€™á€Ÿá€¯á€á€º Player ID á€‘á€Šá€·á€ºá€•á€«á‹');
    const reason = quickIdentifier ? 'Banned from Users tab' : banReason.trim() || 'Suspicious / Spam activity';
    try {
      await adminMutation({ action: 'blacklist_add', identifier: target, type: quickIdentifier ? quickType : banType, reason });
      if (!quickIdentifier) {
        setBanInput('');
        setBanReason('');
      }
      fetchSecurity();
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const handleRemoveBan = async (id?: number, identifier?: string) => {
    if (!window.confirm('Ban á€–á€¼á€¯á€á€ºá€•á€±á€¸á€™á€Šá€ºá€™á€¾á€¬ á€žá€±á€á€»á€¬á€•á€«á€žá€œá€¬á€¸?')) return;
    try {
      await adminMutation({ action: 'blacklist_remove', id, identifier });
      fetchSecurity();
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  // ==================== FEATURE 5: STOREFRONT CONTROLS & PROMO ACTIONS ====================
  const saveStoreSettings = async (overrideSettings?: StoreSettings) => {
    setSavingSettings(true);
    setSettingsMsg('');
    const payload = overrideSettings || storeSettings;
    try {
      await adminMutation({ action: 'save_store_settings', settings: payload });
      setStoreSettings(payload);
      setSettingsMsg('âœ… Storefront Settings á€žá€­á€™á€ºá€¸á€†á€Šá€ºá€¸á€•á€¼á€®á€¸á€•á€«á€•á€¼á€®!');
      setTimeout(() => setSettingsMsg(''), 3000);
    } catch (err: any) {
      setSettingsMsg('âŒ ' + err.message);
    } finally {
      setSavingSettings(false);
    }
  };

  const toggleItemOutOfStock = async (itemId: string) => {
    const current = new Set(storeSettings.out_of_stock_ids || []);
    if (current.has(itemId)) current.delete(itemId);
    else current.add(itemId);
    const updated = { ...storeSettings, out_of_stock_ids: Array.from(current) };
    setStoreSettings(updated);
    await saveStoreSettings(updated);
  };

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPromoCode.trim()) return alert('Promo Code á€‘á€Šá€·á€ºá€•á€«á‹');
    try {
      await adminMutation({
        action: 'promo_create',
        code: newPromoCode.trim(),
        discount_type: newPromoType,
        discount_value: Number(newPromoVal),
        min_order_mmk: Number(newPromoMin || 0),
        max_uses: Number(newPromoMax || 100),
      });
      setNewPromoCode('');
      fetchStore();
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  // ==================== AUTH & EXISTING ACTIONS ====================
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setLoginError(data?.error || 'Invalid credentials');
        return;
      }
      setLoggedInUser(data.username || 'Admin');
      setUsername('');
      setPassword('');
      setIsLoggedIn(true);
    } catch {
      setLoginError('Network error. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE', credentials: 'same-origin' });
    } catch {}
    setIsLoggedIn(false);
    setOrders([]);
    setWalletTopups([]);
    setUsersList([]);
  };

  const approveOrderForBot = async (order: any) => {
    try {
      await adminMutation({ action: 'update_order_status', id: order.id, status: 'approved' });
      fetchOrders();
      alert('â³ Bot á€žá€­á€¯á€· á€¡á€±á€¬á€ºá€’á€«á€•á€­á€¯á€·á€”á€±á€•á€«á€žá€Šá€º... á€€á€»á€±á€¸á€‡á€°á€¸á€•á€¼á€¯á á€á€±á€á€¹á€á€…á€±á€¬á€„á€·á€ºá€•á€«á‹');
      const response = await fetch('/api/autofill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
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
      if (result.success) alert('âœ… ' + result.message);
      else {
        alert('âŒ Bot Error: ' + (result.message || result.error));
        await adminMutation({ action: 'update_order_status', id: order.id, status: 'pending' });
      }
      fetchOrders();
    } catch (err: any) {
      alert('Error triggering bot: ' + err.message);
      try {
        await adminMutation({ action: 'update_order_status', id: order.id, status: 'pending' });
      } catch {}
      fetchOrders();
    }
  };

  const markAsDone = async (id: string) => {
    try {
      await adminMutation({ action: 'update_order_status', id, status: 'done' });
      fetchOrders();
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const deleteOrder = async (id: string) => {
    if (!window.confirm('á€žá€±á€á€»á€¬á€•á€¼á€®á€œá€¬á€¸? á€¡á€±á€¬á€ºá€’á€«á€€á€­á€¯ á€–á€»á€€á€ºá€•á€…á€ºá€•á€«á€™á€Šá€ºá‹')) return;
    try {
      await adminMutation({ action: 'delete_order', id });
      fetchOrders();
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const refundOrder = async (order: any) => {
    if (!order.user_email) return alert('á€’á€®á€¡á€±á€¬á€ºá€’á€«á€€ Email á€™á€•á€«á€á€²á€·á€¡á€á€½á€€á€º Wallet á€‘á€² á€„á€½á€±á€•á€¼á€”á€ºá€¡á€™á€ºá€¸á€œá€­á€¯á€· á€™á€›á€•á€«á‹');
    if (!window.confirm(`${order.user_email} á€›á€²á€· Wallet á€žá€­á€¯á€· á€„á€½á€± ${order.price} Ks á€•á€¼á€”á€ºá€¡á€™á€ºá€¸á€™á€Šá€ºá€™á€¾á€¬ á€žá€±á€á€»á€¬á€•á€«á€žá€œá€¬á€¸?`)) return;
    try {
      await adminMutation({ action: 'refund_order', id: order.id });
      alert('âœ… á€„á€½á€±á€•á€¼á€”á€ºá€¡á€™á€ºá€¸á€á€¼á€„á€ºá€¸ (Refund) á€¡á€±á€¬á€„á€ºá€™á€¼á€„á€ºá€•á€«á€žá€Šá€º!');
      fetchOrders();
      fetchUsers();
    } catch (err: any) {
      alert('Error refunding: ' + err.message);
    }
  };

  const approveWalletTopup = async (id: string, email: string, amount: number) => {
    if (!window.confirm(`${email} á€žá€­á€¯á€· á€„á€½á€± ${amount} Ks á€–á€¼á€Šá€·á€ºá€žá€½á€„á€ºá€¸á€•á€±á€¸á€™á€Šá€ºá€™á€¾á€¬ á€žá€±á€á€»á€¬á€•á€«á€žá€œá€¬á€¸?`)) return;
    try {
      await adminMutation({ action: 'approve_wallet', id });
      fetchWalletTopups();
      fetchUsers();
      alert('âœ… Wallet á€žá€­á€¯á€· á€„á€½á€±á€–á€¼á€Šá€·á€ºá€žá€½á€„á€ºá€¸á€á€¼á€„á€ºá€¸ á€¡á€±á€¬á€„á€ºá€™á€¼á€„á€ºá€•á€«á€žá€Šá€º!');
    } catch (err: any) {
      alert('Error approving wallet: ' + err.message);
    }
  };

  const deleteWalletTopup = async (id: string) => {
    if (!window.confirm('á€„á€½á€±á€–á€¼á€Šá€·á€ºá€™á€¾á€á€ºá€á€™á€ºá€¸á€€á€­á€¯ á€–á€»á€€á€ºá€•á€…á€ºá€•á€«á€™á€Šá€ºá€œá€¬á€¸?')) return;
    try {
      await adminMutation({ action: 'delete_wallet', id });
      fetchWalletTopups();
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const handleManualWalletAdjust = async (mode: 'add' | 'sub') => {
    if (!adjustUser) return;
    const amt = Number(adjustAmount);
    if (!amt || amt <= 0) return alert('á€„á€½á€±á€•á€™á€¬á€ á€™á€¾á€”á€ºá€€á€”á€ºá€…á€½á€¬ á€‘á€Šá€·á€ºá€•á€«á‹');
    setIsAdjustingWallet(true);
    try {
      await adminMutation({ action: 'adjust_wallet', email: adjustUser.email, amount: amt, mode });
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
    if (data.length === 0) return alert('á€‘á€¯á€á€ºá€šá€°á€…á€›á€¬ á€’á€±á€á€¬á€™á€›á€¾á€­á€•á€«á‹');
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map((obj) => Object.values(obj).map((val) => `"${val}"`).join(',')).join('\n');
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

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
      if (!fullGroupMap[cat]) fullGroupMap[cat] = detectCategoryGroup(cat, dynamicCategoryNames[cat] || '');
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

  const applyBulkPricing = () => {
    if (!window.confirm(`Rate: ${bulkRate} Ks | Profit: ${bulkMargin}% á€–á€¼á€„á€·á€º Base USD á€›á€¾á€­á€žá€±á€¬ Item á€¡á€¬á€¸á€œá€¯á€¶á€¸ á€á€½á€€á€ºá€™á€Šá€ºá€œá€¬á€¸?`)) return;
    const updatedPrices = { ...gamePrices };
    let changedCount = 0;
    Object.keys(updatedPrices).forEach((cat) => {
      updatedPrices[cat] = updatedPrices[cat].map((item) => {
        if (item.base_usd && item.base_usd > 0) {
          const costInMmk = item.base_usd * bulkRate;
          changedCount++;
          return { ...item, price: Math.ceil(costInMmk + costInMmk * (bulkMargin / 100)) };
        }
        return item;
      });
    });
    setGamePrices(updatedPrices);
    alert(`âœ… á€•á€…á€¹á€…á€Šá€ºá€¸ ${changedCount} á€á€¯ Auto á€á€½á€€á€ºá€á€»á€€á€ºá€•á€¼á€®á€¸á€•á€«á€•á€¼á€®á‹ 'Save All Changes' á€€á€­á€¯ á€†á€€á€ºá€”á€¾á€­á€•á€ºá€•á€«á‹`);
  };

  const importAllFzrItems = async () => {
    setIsImportingAllFzr(true);
    setPriceSyncNotice('');
    setPriceSyncDebug('');
    try {
      const res = await fetch('/api?action=all_offers', { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'FazerCards offers á€†á€½á€²á€šá€°á á€™á€›á€•á€«');
      const liveOffers: any[] = data.offers || [];
      if (liveOffers.length === 0) throw new Error('FazerCards API á€™á€¾ Offer list á€™á€›á€›á€¾á€­á€•á€«');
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
        if (!nextGroups[cid]) nextGroups[cid] = detectCategoryGroup(cid, cname);
        if (!updatedPrices[cid]) updatedPrices[cid] = [];

        const sellMmk = Math.ceil(usd * bulkRate + usd * bulkRate * (bulkMargin / 100));
        const scopedId = `${cid}__${oid}`;
        const existingIdx = updatedPrices[cid].findIndex(
          (it: any) => String(it.id) === oid || String(it.id) === scopedId || String(it.offer_id || '') === oid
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
          updatedPrices[cid].push({ id: scopedId, offer_id: oid, name: title, price: sellMmk, bonus: 'FZR Auto', base_usd: usd });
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
      await adminMutation({ action: 'save_prices', items: allItems });
      setPriceSyncNotice(`âœ… Category ${importedCategories.size} á€á€¯á€”á€¾á€„á€·á€º Item ${importedCount} á€á€¯á€œá€¯á€¶á€¸ Save á€œá€¯á€•á€ºá€•á€¼á€®á€¸á€•á€«á€•á€¼á€®!`);
    } catch (err: any) {
      setPriceSyncDebug('âŒ Import Error: ' + err.message);
    } finally {
      setIsImportingAllFzr(false);
    }
  };

  const syncLiveFzrPricesNow = async () => {
    setIsSyncingFzrPrices(true);
    setPriceSyncNotice('');
    setPriceSyncDebug('');
    try {
      const res = await fetch('/api?action=all_offers', { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'FazerCards offers á€†á€½á€²á€šá€°á á€™á€›á€•á€«');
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
          const allSigs = new Set([...getPackageSignatures(o.title || o.name || ''), ...getPackageSignatures(oid)]);
          allSigs.forEach((sig) => {
            if (sig && !byCatAndSig.has(`${cid}::${sig}`)) byCatAndSig.set(`${cid}::${sig}`, usd);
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
          if (manualLinkedKey) liveUsd = byCatAndOffer.get(manualLinkedKey.toLowerCase());
          if (!liveUsd) {
            for (const c of catCandidates) {
              liveUsd = byCatAndOffer.get(`${c}::${idLower}`);
              if (!liveUsd) {
                for (const sig of itemSigs) {
                  liveUsd = byCatAndSig.get(`${c}::${sig}`);
                  if (liveUsd) break;
                }
              }
              if (liveUsd && liveUsd > 0) break;
            }
          }
          if (liveUsd && liveUsd > 0) {
            matchedCount++;
            nextLiveMap[itemKey] = true;
            return { ...item, base_usd: liveUsd, price: Math.ceil(liveUsd * bulkRate * (1 + bulkMargin / 100)) };
          }
          const fallbackUsd = Number(item.base_usd) || 0;
          if (fallbackUsd > 0) {
            return { ...item, price: Math.ceil(fallbackUsd * bulkRate * (1 + bulkMargin / 100)) };
          }
          return item;
        });
      });

      if (matchedCount === 0) {
        setPriceSyncDebug(`âš ï¸ Matched 0 items. Categories=${data.categoriesCount ?? 0}, Offers=${liveOffers.length}`);
        return;
      }
      setGamePrices(updatedPrices);
      setLiveSyncedKeys(nextLiveMap);
      await adminMutation({ action: 'save_prices', items: buildDedupedItemsPayload(updatedPrices) });
      setPriceSyncNotice(`âœ… Live Item ${matchedCount} á€á€¯á á€šá€”á€±á€· USD á€ˆá€±á€¸á€¡á€™á€¾á€”á€ºá€™á€»á€¬á€¸ Save á€œá€¯á€•á€ºá€•á€¼á€®á€¸á€•á€«á€•á€¼á€®!`);
    } catch (err: any) {
      setPriceSyncDebug('âŒ Sync Error: ' + err.message);
    } finally {
      setIsSyncingFzrPrices(false);
    }
  };

  const handleLinkFzrOfferToItem = (categoryKey: string, itemId: string, compositeKey: string) => {
    const itemKey = `${categoryKey}::${itemId}`;
    const updatedLinks = { ...manualFzrOfferLinks };
    if (!compositeKey) delete updatedLinks[itemKey];
    else updatedLinks[itemKey] = compositeKey;
    setManualFzrOfferLinks(updatedLinks);
    try {
      localStorage.setItem('painggyi_fzr_manual_links', JSON.stringify(updatedLinks));
    } catch {}
    const matchedOffer = fzrAllOffersCache.find(
      (o) => `${String(o.category_id).toLowerCase()}::${String(o.offer_id).toLowerCase()}` === compositeKey.toLowerCase()
    );
    if (matchedOffer && Number(matchedOffer.usd) > 0) {
      const usd = Number(matchedOffer.usd);
      setGamePrices((prev) => ({
        ...prev,
        [categoryKey]: prev[categoryKey].map((it) =>
          it.id === itemId ? { ...it, base_usd: usd, price: Math.ceil(usd * bulkRate * (1 + bulkMargin / 100)) } : it
        ),
      }));
      setLiveSyncedKeys((prev) => ({ ...prev, [itemKey]: true }));
    }
  };

  const handleSavePrices = async () => {
    setIsSaving(true);
    try {
      await adminMutation({ action: 'save_prices', items: buildDedupedItemsPayload(gamePrices) });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error: any) {
      alert('Error saving: ' + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePriceChange = (category: string, id: string, newPrice: string, field: 'price' | 'base_usd') => {
    let sanitized = newPrice.replace(/[^0-9.]/g, '');
    if (sanitized.length > 1 && sanitized.startsWith('0') && !sanitized.startsWith('0.')) sanitized = sanitized.replace(/^0+/, '');
    setGamePrices((prev) => ({
      ...prev,
      [category]: (prev[category] || []).map((item) => {
        if (item.id !== id) return item;
        if (field === 'base_usd') {
          const usdVal = Number(sanitized) || 0;
          const autoMmk = usdVal > 0 ? Math.ceil(usdVal * bulkRate * (1 + bulkMargin / 100)) : item.price;
          return { ...item, base_usd: sanitized, price: autoMmk };
        }
        return { ...item, [field]: sanitized };
      }),
    }));
  };

  const handleSendAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annMessage) return alert('á€á€±á€«á€„á€ºá€¸á€…á€‰á€ºá€”á€¾á€„á€·á€º á€…á€¬á€žá€¬á€¸ á€‘á€Šá€·á€ºá€•á€«á‹');
    setIsSendingAnn(true);
    try {
      await adminMutation({ action: 'send_announcement', title: annTitle, message: annMessage, type: annType });
      alert('âœ… á€€á€¼á€±á€„á€¼á€¬á€á€»á€€á€º á€•á€±á€¸á€•á€­á€¯á€·á€•á€¼á€®á€¸á€•á€«á€•á€¼á€®!');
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
    if (!jcSelectedPkgId) return alert('Package á€á€…á€ºá€á€¯ á€›á€½á€±á€¸á€á€»á€šá€ºá€•á€«á‹');
    const chosen = jcProducts.find((p) => String(p.id) === String(jcSelectedPkgId));
    if (!chosen) return;
    setJcOrdering(true);
    setJcIssuedCodes([]);
    setJcStatusMsg('');
    try {
      const sellMmk = Math.ceil((Number(chosen.price || 0) * jcRateMmk * (1 + jcProfitPct / 100)) / 100) * 100;
      const res = await fetch('/api/admin/jcplay', {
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
        setJcStatusMsg('âŒ ' + (data.error || 'Order á€™á€¡á€±á€¬á€„á€ºá€™á€¼á€„á€ºá€•á€«'));
        return;
      }
      setJcIssuedCodes(data.codes || []);
      const oid = String(data.orderId || data.requestId || data.raw?.data?.order_id || '');
      if (oid) {
        setJcLastOrderId(oid);
        setJcQueryOrderId(oid);
      }
      setJcStatusMsg('âœ… JCPlay Order á€¡á€±á€¬á€„á€ºá€™á€¼á€„á€ºá€•á€«á€•á€¼á€®!');
      fetchJcplayData(jcSelectedProduct);
    } catch (err: any) {
      setJcStatusMsg('âŒ Error: ' + err.message);
    } finally {
      setJcOrdering(false);
    }
  };

  const handleJcplayQueryOrder = async () => {
    if (!jcQueryOrderId.trim()) return;
    setJcStatusMsg('Order á€…á€…á€ºá€†á€±á€¸á€”á€±á€•á€«á€žá€Šá€º...');
    try {
      const res = await fetch('/api/admin/jcplay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'query', orderId: jcQueryOrderId.trim() }),
      });
      const data = await res.json();
      setJcQueryResult(data);
      setJcStatusMsg(data.ok ? 'âœ… Order Status á€›á€›á€¾á€­á€•á€«á€•á€¼á€®á‹' : 'âŒ Query á€™á€¡á€±á€¬á€„á€ºá€™á€¼á€„á€ºá€•á€«á‹');
    } catch (err: any) {
      setJcStatusMsg('âŒ Error: ' + err.message);
    }
  };

  const fetchFzrOffers = async (catId: string) => {
    if (!catId) {
      setFzrOffers([]);
      setFzrOfferId('');
      return;
    }
    setFzrLoadingCatalog(true);
    try {
      const res = await fetch(`/api?action=offers&category_id=${encodeURIComponent(catId)}`, { credentials: 'same-origin' });
      const data = await res.json();
      const list = Array.isArray(data) ? data : data?.data || data?.offers || [];
      setFzrOffers(list);
      setFzrOfferId(list.length > 0 ? String(list[0].offer_id || list[0].id || '') : '');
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
      const res = await fetch('/api?action=categories', { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok || data?.ok === false) {
        setFzrCategories([]);
        setFzrStatusMsg('â„¹ï¸ category_id á€”á€²á€· offer_id á€€á€­á€¯ á€€á€­á€¯á€šá€ºá€á€­á€¯á€„á€ºá€›á€­á€¯á€€á€ºá€‘á€Šá€·á€ºá€•á€¼á€®á€¸ Order á€á€„á€ºá€”á€­á€¯á€„á€ºá€•á€«á€á€šá€ºá‹');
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
      setFzrStatusMsg('âŒ Catalog Error: ' + err.message);
    } finally {
      setFzrLoadingCatalog(false);
    }
  };

  const handleFzrAutoOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fzrCategoryId.trim() || !fzrOfferId.trim()) return alert('category_id á€”á€²á€· offer_id á€‘á€Šá€·á€ºá€•á€«á‹');
    setFzrOrdering(true);
    setFzrOrderResult(null);
    setFzrStatusMsg('');
    const fieldsPayload: Record<string, string> = {};
    if (fzrField1.trim()) fieldsPayload.additionalProp1 = fzrField1.trim();
    if (fzrField2.trim()) fieldsPayload.additionalProp2 = fzrField2.trim();
    if (fzrField3.trim()) fieldsPayload.additionalProp3 = fzrField3.trim();
    const idempotencyKey =
      typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `fzr_${Date.now()}`;
    try {
      const res = await fetch('/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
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
      setFzrStatusMsg(data?.ok !== false && res.ok ? 'âœ… FazerCards Order á€•á€­á€¯á€·á€•á€¼á€®á€¸á€•á€«á€•á€¼á€®!' : 'âŒ FazerCards Order Error');
      fetchFzrBalance();
    } catch (err: any) {
      setFzrStatusMsg('âŒ Error: ' + err.message);
    } finally {
      setFzrOrdering(false);
    }
  };

  const handleFzrQueryOrder = async () => {
    if (!fzrQueryOrderId.trim()) return;
    setFzrStatusMsg('Order á€…á€…á€ºá€†á€±á€¸á€”á€±á€•á€«á€žá€Šá€º...');
    try {
      const res = await fetch(`/api?action=order&orderId=${encodeURIComponent(fzrQueryOrderId.trim())}`, { credentials: 'same-origin' });
      const data = await res.json();
      setFzrQueryResult(data);
      setFzrStatusMsg(res.ok ? 'âœ… Order Status á€›á€›á€¾á€­á€•á€«á€•á€¼á€®á‹' : 'âŒ Query á€™á€¡á€±á€¬á€„á€ºá€™á€¼á€„á€ºá€•á€«á‹');
    } catch (err: any) {
      setFzrStatusMsg('âŒ Error: ' + err.message);
    }
  };

  // Filtered Lists
  const filteredOrders = orders.filter((o) => {
    const q = orderSearch.toLowerCase();
    const matchSearch =
      (o.user_email || '').toLowerCase().includes(q) ||
      (o.player_id || '').toLowerCase().includes(q) ||
      (o.item_name || '').toLowerCase().includes(q) ||
      (o.game_name || '').toLowerCase().includes(q);
    return matchSearch && (orderStatusFilter === 'all' || o.status === orderStatusFilter);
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
        String(o.player_id || '').toLowerCase().includes(q)
      );
    })
    .slice(0, 8);

  const filteredWalletTopups = walletTopups.filter(
    (w) => (w.email || '').toLowerCase().includes(walletSearch.toLowerCase()) && (walletStatusFilter === 'all' || w.status === walletStatusFilter)
  );
  const paginatedWallet = filteredWalletTopups.slice((walletPage - 1) * itemsPerPage, walletPage * itemsPerPage);
  const totalWalletPages = Math.ceil(filteredWalletTopups.length / itemsPerPage);

  const filteredUsers = usersList.filter((u) => (u.email || '').toLowerCase().includes(userSearch.toLowerCase()));
  const paginatedUsers = filteredUsers.slice((userPage - 1) * itemsPerPage, userPage * itemsPerPage);
  const totalUserPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const filteredAuditLogs = auditLogs.filter((l) => {
    const q = auditSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      String(l.action || '').toLowerCase().includes(q) ||
      String(l.admin_user || '').toLowerCase().includes(q) ||
      String(l.target || '').toLowerCase().includes(q) ||
      String(l.details || '').toLowerCase().includes(q) ||
      String(l.ip_address || '').toLowerCase().includes(q)
    );
  });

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
    return catKey.toLowerCase().includes(q) || catTitle.includes(q) || (items as any[]).some((it) => String(it.name || '').toLowerCase().includes(q));
  });

  const switchTab = (tab: AdminTab) => {
    setActiveTab(tab);
    if (tab === 'orders') setOrderPage(1);
    if (tab === 'wallet') setWalletPage(1);
    if (tab === 'users') setUserPage(1);
    if (tab === 'security') fetchSecurity();
    if (tab === 'store') fetchStore();
    if (tab === 'jcplay') fetchJcplayData();
    if (tab === 'fzr') fetchFzrCatalog();
  };

  const refreshEverything = () => {
    fetchScopedData('all');
    fetchFzrBalance();
    fetchJcplayData(jcSelectedProduct);
  };

  const navSections: { title: string; items: { id: AdminTab; label: string; icon: string; badge?: number | string }[] }[] = [
    {
      title: 'MAIN MENU',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: 'âŠž' },
        { id: 'orders', label: 'Transactions', icon: 'â‡„', badge: stats.pendingOrders > 0 ? stats.pendingOrders : undefined },
        { id: 'wallet', label: 'Wallet Topups', icon: 'â—«', badge: stats.pendingWallets > 0 ? stats.pendingWallets : undefined },
        { id: 'users', label: 'Users', icon: 'â—Ž', badge: usersList.length },
      ],
    },
    {
      title: 'SHOP CONTROLS',
      items: [
        { id: 'mapping', label: 'Prices & Stock', icon: 'â—ˆ' },
        { id: 'store', label: 'Store & Promos', icon: 'âš™', badge: storeSettings.maintenance_mode ? 'OFF' : undefined },
        { id: 'security', label: 'Security & Logs', icon: 'ðŸ›¡', badge: blacklist.length > 0 ? blacklist.length : undefined },
        { id: 'calculator', label: 'Profit Calc', icon: 'â–¤' },
        { id: 'announcements', label: 'Broadcast', icon: 'âœ¦' },
      ],
    },
    {
      title: 'INTEGRATIONS',
      items: [
        { id: 'jcplay', label: 'JCPlay Auto', icon: 'â–' },
        { id: 'fzr', label: 'FazerCards API', icon: 'âš¡' },
      ],
    },
  ];

  const tabBreadcrumbs: Record<AdminTab, string> = {
    dashboard: 'Dashboard',
    orders: 'Transactions',
    wallet: 'Wallet Topups',
    users: 'Users',
    mapping: 'Prices & Stock',
    store: 'Storefront Controls & Promos',
    security: 'Security Audit & Blacklist',
    calculator: 'Profit Calculator',
    announcements: 'Broadcast',
    jcplay: 'JCPlay Auto',
    fzr: 'FazerCards API',
  };

  if (authChecking) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#F3F5F8] text-[#111827] font-sans">
        <div className="flex items-center gap-3 px-5 py-3 bg-white border border-[#E5E7EB] rounded-2xl shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0F7D4E] animate-ping" />
          <span className="text-xs font-bold text-[#374151]">Verifying secure session...</span>
        </div>
      </main>
    );
  }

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
              <h1 className="text-lg font-extrabold text-[#111827] leading-tight">PaingGyiShop</h1>
              <p className="text-[11px] font-semibold text-[#0F7D4E]">ðŸ”’ Protected Admin Console</p>
            </div>
          </div>
          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-xs font-semibold text-center">
              {loginError}
            </div>
          )}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">Username</label>
              <input type="text" autoComplete="username" placeholder="Admin username" value={username} onChange={(e) => setUsername(e.target.value)} className={`w-full px-3.5 py-2.5 text-sm ${lightInput}`} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">Password</label>
              <input type="password" autoComplete="current-password" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" value={password} onChange={(e) => setPassword(e.target.value)} className={`w-full px-3.5 py-2.5 text-sm ${lightInput}`} required />
            </div>
            <button type="submit" disabled={isLoggingIn} className={`w-full py-3 text-sm mt-2 ${emeraldBtn}`}>
              {isLoggingIn ? 'Signing In...' : 'Sign In Securely'}
            </button>
          </div>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F7F9] text-[#111827] font-sans flex flex-col lg:flex-row h-screen overflow-hidden selection:bg-[#0F7D4E]/15">
      {/* LEFT SIDEBAR */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-[#EAECEF] flex-col shrink-0 z-20">
        <div className="h-16 px-5 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#0F7D4E] text-white flex items-center justify-center font-black text-xs shadow-sm overflow-hidden shrink-0">
            <img
              src="/painggyi-logo.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<span>âš¡</span>';
              }}
            />
          </div>
          <span className="font-extrabold text-[16px] tracking-tight text-[#111827]">PaingGyiShop</span>
        </div>

        <div className="px-4 pb-3">
          <div className="relative flex items-center">
            <span className="absolute left-3 text-[#9CA3AF] text-xs">ðŸ”</span>
            <input
              type="text"
              placeholder="Search menu..."
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              className="w-full bg-[#F7F8FA] border border-[#EAECEF] rounded-xl pl-8 pr-3 py-2 text-xs text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#0F7D4E]"
            />
          </div>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-4 overflow-y-auto">
          {navSections.map((section) => {
            const items = section.items.filter((it) => (!sidebarSearch.trim() ? true : it.label.toLowerCase().includes(sidebarSearch.toLowerCase())));
            if (items.length === 0) return null;
            return (
              <div key={section.title}>
                <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">{section.title}</p>
                <div className="space-y-1">
                  {items.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => switchTab(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-semibold transition-all ${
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
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${isActive ? 'bg-white/15 text-white' : item.badge === 'OFF' ? 'bg-[#FEE2E2] text-[#DC2626]' : 'text-[#6B7280]'}`}>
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
            <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">GENERAL</p>
            <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-semibold text-[#4B5563] hover:text-[#DC2626] hover:bg-[#FEF2F2]">
              <span>â†ª</span>
              <span>Log out</span>
            </button>
          </div>
        </nav>

        <div className="p-3.5">
          <div className="bg-[#F8F9FB] border border-[#EAECEF] rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#111827]">
              <span>Store Status</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${storeSettings.maintenance_mode ? 'bg-[#FEE2E2] text-[#DC2626]' : 'bg-[#ECFDF5] text-[#059669]'}`}>
                {storeSettings.maintenance_mode ? 'Maintenance' : 'Live'}
              </span>
            </div>
            <p className="text-[11px] text-[#6B7280] mt-1">1 USD = {bulkRate.toLocaleString()} Ks â€¢ {bulkMargin}%</p>
            <button onClick={() => switchTab('store')} className={`w-full mt-2.5 py-1.5 text-[11px] ${emeraldBtn}`}>
              Quick Controls
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN SHELL */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 px-4 lg:px-7 bg-white border-b border-[#EAECEF] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 text-xs min-w-0">
            <button onClick={() => switchTab('dashboard')} className="w-7 h-7 rounded-lg border border-[#EAECEF] bg-white hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] shrink-0">
              â†
            </button>
            <div className="flex items-center gap-1.5 truncate">
              <span className="text-[#9CA3AF] font-medium hidden sm:inline">PaingGyiShop</span>
              <span className="text-[#D1D5DB] hidden sm:inline">â€º</span>
              <span className="font-bold text-[#111827] truncate">{tabBreadcrumbs[activeTab]}</span>
            </div>
            {storeSettings.maintenance_mode && (
              <span className="px-2.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-[10px] font-bold">
                âš ï¸ Maintenance ON
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-[#EAECEF] bg-[#F9FAFB]">
              <div className="w-7 h-7 rounded-full bg-[#181A1F] text-white flex items-center justify-center text-[10px] font-bold uppercase">
                {loggedInUser.slice(0, 2)}
              </div>
              <span className="text-xs font-semibold text-[#111827]">{loggedInUser}</span>
            </div>
            <button onClick={refreshEverything} className={`px-3.5 py-2 text-xs flex items-center gap-1.5 ${emeraldBtn}`}>
              <span>â†»</span>
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button onClick={handleLogout} className="lg:hidden px-2.5 py-2 rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] text-[#DC2626] text-xs font-bold">
              Exit
            </button>
          </div>
        </header>

        {/* Mobile Nav */}
        <div className="lg:hidden px-4 py-2.5 bg-white border-b border-[#EAECEF] flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'orders', label: `Orders (${stats.pendingOrders})` },
            { id: 'wallet', label: `Wallet (${stats.pendingWallets})` },
            { id: 'users', label: `Users (${usersList.length})` },
            { id: 'mapping', label: 'Prices' },
            { id: 'store', label: 'Store & Promos' },
            { id: 'security', label: 'Security' },
            { id: 'calculator', label: 'Calc' },
            { id: 'announcements', label: 'Broadcast' },
            { id: 'jcplay', label: 'JCPlay' },
            { id: 'fzr', label: 'FZR' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id as AdminTab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap ${
                activeTab === tab.id ? 'bg-[#181A1F] text-white' : 'bg-[#F3F4F6] text-[#4B5563]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 lg:p-7">
          {/* ==================== 1. DASHBOARD + REAL NET PROFIT ==================== */}
          {activeTab === 'dashboard' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl lg:text-2xl font-extrabold text-[#111827] tracking-tight">Overview &amp; Net Profit</h1>
                  <p className="text-xs text-[#6B7280] mt-0.5">Live revenue, cost-adjusted net profit &amp; store performance</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setChartMode(chartMode === 'monthly' ? 'daily' : 'monthly')} className={`px-3.5 py-2 text-xs ${ghostBtn}`}>
                    {chartMode === 'monthly' ? 'This Year âŒ„' : 'Last 7 Days âŒ„'}
                  </button>
                  <button onClick={refreshEverything} className={`px-3.5 py-2 text-xs ${ghostBtn}`}>
                    â†» Sync Data
                  </button>
                </div>
              </div>

              {/* TOP 3 KPI CARDS WITH NET PROFIT */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl overflow-hidden border border-[#0B663F] bg-white shadow-[0_8px_24px_rgba(15,125,78,0.14)] flex flex-col">
                  <div className="p-5 bg-gradient-to-br from-[#128A56] via-[#0D6E44] to-[#064328] text-white flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white text-[#0F7D4E] flex items-center justify-center text-lg shadow-sm">ðŸ’Ž</div>
                        <div>
                          <p className="text-sm font-bold text-white">Net Profit (All-Time)</p>
                          <p className="text-[11px] text-emerald-100/80">Revenue: {stats.totalSales.toLocaleString()} Ks</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-white text-[#0F7D4E] text-[10px] font-extrabold">{stats.avgMarginPct}% margin</span>
                    </div>
                    <div className="mt-5 flex items-baseline gap-2.5 flex-wrap">
                      <p className="text-2xl lg:text-[28px] font-extrabold tracking-tight text-white">
                        +{stats.totalProfit.toLocaleString()} <span className="text-sm font-semibold text-emerald-100">Ks</span>
                      </p>
                    </div>
                  </div>
                  <button onClick={() => switchTab('orders')} className="px-5 py-3 bg-white hover:bg-[#F9FAFB] flex items-center justify-between text-xs font-semibold text-[#374151]">
                    <span>See profit breakdown</span>
                    <span>â†’</span>
                  </button>
                </div>

                <div className={`${whiteCard} overflow-hidden flex flex-col`}>
                  <div className="p-5 flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#0F7D4E] flex items-center justify-center text-lg">ðŸ“ˆ</div>
                        <div>
                          <p className="text-sm font-bold text-[#111827]">This Month Profit</p>
                          <p className="text-[11px] text-[#6B7280]">Sales: {stats.monthSales.toLocaleString()} Ks</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10px] font-bold">{stats.doneOrdersCount} done</span>
                    </div>
                    <div className="mt-5 flex items-baseline gap-2 flex-wrap">
                      <p className="text-2xl lg:text-[28px] font-extrabold tracking-tight text-[#0F7D4E]">
                        +{stats.monthProfit.toLocaleString()} <span className="text-sm font-semibold text-[#6B7280]">Ks</span>
                      </p>
                    </div>
                  </div>
                  <button onClick={() => switchTab('orders')} className="px-5 py-3 border-t border-[#F0F1F4] hover:bg-[#F9FAFB] flex items-center justify-between text-xs font-semibold text-[#374151]">
                    <span>Today Profit: +{stats.todayProfit.toLocaleString()} Ks</span>
                    <span>â†’</span>
                  </button>
                </div>

                <div className={`${whiteCard} overflow-hidden flex flex-col`}>
                  <div className="p-5 flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#111827] flex items-center justify-center text-lg">ðŸ¦</div>
                        <div>
                          <p className="text-sm font-bold text-[#111827]">Wallet Deposits</p>
                          <p className="text-[11px] text-[#6B7280]">Top Profit: {stats.topGame}</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#F3F4F6] text-[#374151] text-[10px] font-bold">{usersList.length} users</span>
                    </div>
                    <div className="mt-5 flex items-baseline gap-2 flex-wrap">
                      <p className="text-2xl lg:text-[28px] font-extrabold tracking-tight text-[#111827]">
                        {stats.totalWalletAmount.toLocaleString()} <span className="text-sm font-semibold text-[#6B7280]">Ks</span>
                      </p>
                    </div>
                  </div>
                  <button onClick={() => switchTab('wallet')} className="px-5 py-3 border-t border-[#F0F1F4] hover:bg-[#F9FAFB] flex items-center justify-between text-xs font-semibold text-[#374151]">
                    <span>Manage wallet topups</span>
                    <span>â†’</span>
                  </button>
                </div>
              </div>

              {/* MIDDLE ROW: WALLETS + CASH FLOW */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className={`lg:col-span-5 p-5 ${whiteCard}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-base font-bold text-[#111827]">My Wallets &amp; APIs</h2>
                      <p className="text-[11px] text-[#6B7280] mt-0.5">Today 1 USD = {bulkRate.toLocaleString()} MMK</p>
                    </div>
                    <button onClick={() => switchTab('mapping')} className="px-3 py-1.5 rounded-full border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] text-[11px] font-semibold text-[#374151]">
                      + Sync Prices
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div onClick={() => switchTab('fzr')} className={`${softInnerCard} p-3.5 cursor-pointer hover:border-[#0F7D4E]/40`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-5 h-5 rounded-full bg-[#ECFDF5] text-[#0F7D4E] flex items-center justify-center text-[10px]">âš¡</span>
                        <span className="text-xs font-bold text-[#374151]">FZR USD</span>
                      </div>
                      <p className="text-lg font-extrabold text-[#111827]">{fzrBalanceUsd !== null ? `$${fzrBalanceUsd.toFixed(2)}` : '---'}</p>
                      <p className="text-[10px] font-bold text-[#059669] mt-1.5">Active</p>
                    </div>

                    <div onClick={() => switchTab('jcplay')} className={`${softInnerCard} p-3.5 cursor-pointer hover:border-[#0F7D4E]/40`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center text-[10px]">ðŸŽŸ</span>
                        <span className="text-xs font-bold text-[#374151]">JCPlay</span>
                      </div>
                      <p className="text-lg font-extrabold text-[#111827]">{jcBalanceUsd !== null ? `$${jcBalanceUsd.toFixed(2)}` : '---'}</p>
                      <p className="text-[10px] font-bold text-[#059669] mt-1.5">Active</p>
                    </div>

                    <div onClick={() => switchTab('orders')} className={`${softInnerCard} p-3.5 cursor-pointer hover:border-[#0F7D4E]/40`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-5 h-5 rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center text-[10px]">â‚­</span>
                        <span className="text-xs font-bold text-[#374151]">Today Sales</span>
                      </div>
                      <p className="text-lg font-extrabold text-[#111827] truncate">{stats.todaySales.toLocaleString()}</p>
                      <p className="text-[10px] font-bold text-[#059669] mt-1.5">+{stats.todayProfit.toLocaleString()} profit</p>
                    </div>

                    <div onClick={() => { setOrderStatusFilter('pending'); switchTab('orders'); }} className={`${softInnerCard} p-3.5 cursor-pointer hover:border-[#0F7D4E]/40`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-5 h-5 rounded-full bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center text-[10px]">â³</span>
                        <span className="text-xs font-bold text-[#374151]">Pending</span>
                      </div>
                      <p className="text-lg font-extrabold text-[#111827]">{stats.pendingOrders} <span className="text-xs font-medium text-[#6B7280]">orders</span></p>
                      <p className={`text-[10px] font-bold mt-1.5 ${stats.pendingOrders > 0 ? 'text-[#D97706]' : 'text-[#059669]'}`}>
                        {stats.pendingOrders > 0 ? 'Action Needed' : 'All Clear'}
                      </p>
                    </div>
                  </div>

                  {/* Top Profitable Games Mini Breakdown */}
                  {stats.topProfitGames.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-[#F0F1F4] space-y-2">
                      <p className="text-[11px] font-bold uppercase text-[#6B7280]">Top Profitable Games</p>
                      {stats.topProfitGames.map((g) => (
                        <div key={g.name} className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#374151] truncate">{g.name} ({g.count})</span>
                          <span className="font-bold text-[#0F7D4E]">+{g.profit.toLocaleString()} Ks</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Cash Flow + Profit Bar Chart */}
                <div className={`lg:col-span-7 p-5 flex flex-col justify-between ${whiteCard}`}>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="text-xs font-semibold text-[#6B7280]">Cash Flow &amp; Profit</p>
                      <h2 className="text-2xl lg:text-[28px] font-extrabold text-[#111827] tracking-tight mt-0.5">
                        {cashFlowBars.reduce((s, b) => s + b.total, 0).toLocaleString()} <span className="text-sm font-semibold text-[#6B7280]">Ks</span>
                      </h2>
                      <p className="text-xs font-bold text-[#0F7D4E] mt-0.5">
                        Est. Net Profit: +{cashFlowBars.reduce((s, b) => s + b.profit, 0).toLocaleString()} Ks
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-[#F3F4F6] p-1 rounded-full border border-[#EAECEF]">
                      <button onClick={() => { setChartMode('daily'); setHoveredBarIdx(null); }} className={`px-3 py-1 rounded-full text-[11px] font-bold ${chartMode === 'daily' ? 'bg-[#0F7D4E] text-white' : 'text-[#6B7280]'}`}>
                        Daily
                      </button>
                      <button onClick={() => { setChartMode('monthly'); setHoveredBarIdx(null); }} className={`px-3 py-1 rounded-full text-[11px] font-bold ${chartMode === 'monthly' ? 'bg-[#0F7D4E] text-white' : 'text-[#6B7280]'}`}>
                        â€¢ Monthly
                      </button>
                    </div>
                  </div>

                  <div className="relative pt-12 pb-2 flex items-end gap-3 h-56">
                    <div className="hidden sm:flex flex-col justify-between h-full text-[10px] font-medium text-[#9CA3AF] pr-2 pb-6 select-none">
                      <span>{formatCompactMmk(maxChartVal)}</span>
                      <span>{formatCompactMmk(maxChartVal * 0.75)}</span>
                      <span>{formatCompactMmk(maxChartVal * 0.5)}</span>
                      <span>{formatCompactMmk(maxChartVal * 0.25)}</span>
                      <span>0k</span>
                    </div>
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
                            {isHighlighted && (
                              <div className="absolute -top-11 left-1/2 -translate-x-1/2 z-20 bg-[#181A1F] text-white rounded-xl px-3 py-2 shadow-lg whitespace-nowrap pointer-events-none">
                                <p className="text-[9px] text-slate-400 font-medium">{bar.fullLabel}</p>
                                <div className="flex justify-between gap-3 text-[11px] font-bold mt-0.5">
                                  <span className="text-slate-300">Sales</span>
                                  <span>{bar.total.toLocaleString()} Ks</span>
                                </div>
                                <div className="flex justify-between gap-3 text-[10px] text-emerald-400 font-bold">
                                  <span>Profit</span>
                                  <span>+{bar.profit.toLocaleString()} Ks</span>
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
                                {isHighlighted && <span className="w-3 h-3 rounded-full bg-[#0F7D4E] border-2 border-white shadow-md absolute -top-1.5 left-1/2 -translate-x-1/2" />}
                              </div>
                            </div>
                            <span className={`text-[11px] font-semibold ${isHighlighted ? 'text-[#111827] font-bold' : 'text-[#9CA3AF]'}`}>{bar.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* RECENT ACTIVITIES */}
              <div className={`${whiteCard} overflow-hidden`}>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0F1F4]">
                  <h2 className="text-base font-bold text-[#111827]">Recent Activities</h2>
                  <div className="flex items-center gap-2">
                    <input type="text" placeholder="ðŸ” Search order, ID, game..." value={dashActivitySearch} onChange={(e) => setDashActivitySearch(e.target.value)} className={`px-3 py-2 text-xs sm:w-60 ${lightInput}`} />
                    <button onClick={() => switchTab('orders')} className={`px-3.5 py-2 text-xs shrink-0 ${ghostBtn}`}>View All â†’</button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F8F9FB] text-[11px] font-semibold text-[#6B7280] border-b border-[#EAECEF]">
                        <th className="py-3 px-5">Activity</th>
                        <th className="py-3 px-4">Account</th>
                        <th className="py-3 px-4">Price &amp; Profit</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F3F6] text-xs">
                      {dashRecentActivities.map((order) => {
                        const st = getStatusMeta(order.status);
                        const econ = computeOrderEconomics(order);
                        return (
                          <tr key={order.id} className="hover:bg-[#FAFBFD]">
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <img src={getGameLogo(order.game_name)} alt={order.game_name} className="w-8 h-8 rounded-lg object-cover border border-[#EAECEF]" />
                                <div>
                                  <p className="font-bold text-[#111827]">{order.item_name}</p>
                                  <p className="text-[11px] text-[#6B7280]">{order.game_name}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-[11px]">
                              <p className="text-[#111827]">{order.player_id}</p>
                              {order.zone_id && <p className="text-[10px] text-[#0F7D4E] truncate max-w-[140px]">{order.zone_id}</p>}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <p className="font-bold text-[#111827]">{Number(order.price).toLocaleString()} Ks</p>
                              <p className="text-[10px] font-bold text-[#059669]">+{econ.profit.toLocaleString()} Ks {econ.exact ? '' : '(est)'}</p>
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
                                  onClick={() => openSlipChecker(order.slip_url, { orderId: String(order.id), expectedAmount: Number(order.price) })}
                                  className="px-2.5 py-1 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] text-[11px] font-semibold"
                                >
                                  ðŸ” Slip
                                </button>
                              )}
                              {order.status === 'pending' && (
                                <button onClick={() => markAsDone(order.id)} className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[11px] font-bold">
                                  âœ“ Done
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. ORDERS ==================== */}
          {activeTab === 'orders' && (
            <div className={`max-w-[1280px] mx-auto overflow-hidden ${whiteCard}`}>
              <div className="p-5 border-b border-[#EAECEF] flex flex-col xl:flex-row gap-3 justify-between xl:items-center">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {['all', 'pending', 'approved', 'done', 'success', 'refunded'].map((st) => (
                    <button key={st} onClick={() => { setOrderStatusFilter(st); setOrderPage(1); }} className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border ${orderStatusFilter === st ? 'bg-[#181A1F] border-[#181A1F] text-white' : 'bg-white border-[#E5E7EB] text-[#4B5563]'}`}>
                      {st}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input type="text" placeholder="Search Email, Game, Player ID..." value={orderSearch} onChange={(e) => { setOrderSearch(e.target.value); setOrderPage(1); }} className={`px-3.5 py-2 text-xs sm:w-64 ${lightInput}`} />
                  <button onClick={() => downloadCSV(filteredOrders, 'orders_export.csv')} className={`px-3.5 py-2 text-xs shrink-0 ${ghostBtn}`}>â¬‡ Export CSV</button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F8F9FB] text-[11px] font-semibold text-[#6B7280] border-b border-[#EAECEF]">
                      <th className="py-3 px-5">Product / Item</th>
                      <th className="py-3 px-4">Customer &amp; ID</th>
                      <th className="py-3 px-4">Price / Profit</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F3F6] text-xs">
                    {paginatedOrders.map((order) => {
                      const st = getStatusMeta(order.status);
                      const econ = computeOrderEconomics(order);
                      const isBanned = bannedSet.has(String(order.user_email || '').toLowerCase()) || bannedSet.has(String(order.player_id || '').toLowerCase());
                      return (
                        <tr key={order.id} className="hover:bg-[#FAFBFD]">
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-3">
                              <img src={getGameLogo(order.game_name)} alt={order.game_name} className="w-9 h-9 rounded-xl object-cover border border-[#EAECEF]" />
                              <div>
                                <p className="font-bold text-[#111827]">{order.item_name}</p>
                                <p className="text-[11px] text-[#6B7280]">#{order.id} â€¢ {order.game_name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1.5">
                              <p className="font-semibold text-[#111827]">{order.user_email || 'Guest'}</p>
                              {isBanned && <span className="px-1.5 py-0.5 rounded bg-[#FEE2E2] text-[#DC2626] text-[9px] font-extrabold">BANNED</span>}
                            </div>
                            <p className="font-mono text-[11px] text-[#4B5563]">ID: {order.player_id}{order.zone_id ? ` | ${order.zone_id}` : ''}</p>
                            <p className="text-[10px] text-[#9CA3AF]">{order.created_at ? new Date(order.created_at).toLocaleString() : ''}</p>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <p className="font-extrabold text-[#111827]">{Number(order.price).toLocaleString()} Ks</p>
                            <p className="text-[10px] font-bold text-[#059669]">+{econ.profit.toLocaleString()} Ks ({order.payment_method})</p>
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
                                onClick={() => openSlipChecker(order.slip_url, { orderId: String(order.id), expectedAmount: Number(order.price) })}
                                className="px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] text-xs font-semibold"
                              >
                                ðŸ” Check Slip
                              </button>
                            )}
                            {order.status === 'pending' && (
                              <>
                                <button onClick={() => approveOrderForBot(order)} className="px-2.5 py-1.5 rounded-lg bg-[#0F7D4E] text-white text-xs font-semibold">ðŸ¤– Auto</button>
                                <button onClick={() => markAsDone(order.id)} className="px-2.5 py-1.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-bold">âœ“</button>
                              </>
                            )}
                            {order.status !== 'refunded' && (
                              <button onClick={() => refundOrder(order)} title="Refund" className="px-2.5 py-1.5 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-[#D97706] text-xs font-bold">ðŸ”™</button>
                            )}
                            <button onClick={() => deleteOrder(order.id)} title="Delete" className="px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-xs font-bold">ðŸ—‘ï¸</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {totalOrderPages > 1 && (
                <div className="p-4 border-t border-[#F0F1F4] flex items-center justify-center gap-3">
                  <button onClick={() => setOrderPage((p) => Math.max(1, p - 1))} disabled={orderPage === 1} className={`px-3.5 py-1.5 text-xs ${ghostBtn}`}>Prev</button>
                  <span className="text-xs font-semibold text-[#6B7280]">Page {orderPage} of {totalOrderPages}</span>
                  <button onClick={() => setOrderPage((p) => Math.min(totalOrderPages, p + 1))} disabled={orderPage === totalOrderPages} className={`px-3.5 py-1.5 text-xs ${ghostBtn}`}>Next</button>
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
                    <button key={st} onClick={() => { setWalletStatusFilter(st); setWalletPage(1); }} className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border ${walletStatusFilter === st ? 'bg-[#181A1F] border-[#181A1F] text-white' : 'bg-white border-[#E5E7EB] text-[#4B5563]'}`}>
                      {st === 'done' ? 'Approved' : st}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input type="text" placeholder="Search Email..." value={walletSearch} onChange={(e) => { setWalletSearch(e.target.value); setWalletPage(1); }} className={`px-3.5 py-2 text-xs sm:w-64 ${lightInput}`} />
                  <button onClick={() => downloadCSV(filteredWalletTopups, 'wallet_export.csv')} className={`px-3.5 py-2 text-xs ${ghostBtn}`}>â¬‡ CSV</button>
                </div>
              </div>
              <div className="divide-y divide-[#F1F3F6]">
                {paginatedWallet.map((topup) => {
                  const st = getStatusMeta(topup.status);
                  return (
                    <div key={topup.id} className="p-4 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFBFD]">
                      <div>
                        <h4 className="font-bold text-[#111827] text-sm">{topup.email}</h4>
                        <p className="text-[11px] text-[#6B7280]">{new Date(topup.created_at).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-extrabold text-[#0F7D4E] text-sm">+{Number(topup.amount).toLocaleString()} Ks</span>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${st.pill}`}>{st.label}</span>
                        {topup.slip_url && (
                          <button
                            onClick={() => openSlipChecker(topup.slip_url, { walletId: String(topup.id), expectedAmount: Number(topup.amount) })}
                            className={`px-2.5 py-1.5 text-xs ${ghostBtn}`}
                          >
                            ðŸ” Check Slip
                          </button>
                        )}
                        {topup.status === 'pending' && (
                          <button onClick={() => approveWalletTopup(topup.id, topup.email, topup.amount)} className={`px-3 py-1.5 text-xs ${emeraldBtn}`}>âœ“ Approve</button>
                        )}
                        <button onClick={() => deleteWalletTopup(topup.id)} className="px-2.5 py-1.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-xs font-bold">ðŸ—‘ï¸</button>
                      </div>
                    </div>
                  );
                })}
              </div>
              {totalWalletPages > 1 && (
                <div className="p-4 border-t border-[#F0F1F4] flex items-center justify-center gap-3">
                  <button onClick={() => setWalletPage((p) => Math.max(1, p - 1))} disabled={walletPage === 1} className={`px-3.5 py-1.5 text-xs ${ghostBtn}`}>Prev</button>
                  <span className="text-xs font-semibold text-[#6B7280]">Page {walletPage} of {totalWalletPages}</span>
                  <button onClick={() => setWalletPage((p) => Math.min(totalWalletPages, p + 1))} disabled={walletPage === totalWalletPages} className={`px-3.5 py-1.5 text-xs ${ghostBtn}`}>Next</button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 4. USERS + QUICK BAN ==================== */}
          {activeTab === 'users' && (
            <div className={`max-w-[1280px] mx-auto p-5 ${whiteCard}`}>
              <div className="flex flex-col sm:flex-row gap-3 mb-5 justify-between sm:items-center">
                <div>
                  <h2 className="text-base font-bold text-[#111827]">Registered Users</h2>
                  <p className="text-xs text-[#6B7280]">Total {filteredUsers.length} accounts â€¢ Banned: {blacklist.length}</p>
                </div>
                <input type="text" placeholder="Search User Email..." value={userSearch} onChange={(e) => { setUserSearch(e.target.value); setUserPage(1); }} className={`px-3.5 py-2 text-xs sm:w-72 ${lightInput}`} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {paginatedUsers.map((user, index) => {
                  const isBanned = bannedSet.has(String(user.email || '').toLowerCase());
                  return (
                    <div key={user.email || index} className={`p-4 flex items-center justify-between gap-2 ${softInnerCard} ${isBanned ? 'border-[#FECACA] bg-[#FEF2F2]/50' : ''}`}>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="font-bold text-[#111827] text-xs truncate">{user.email}</p>
                          {isBanned && <span className="px-1.5 py-0.5 rounded bg-[#DC2626] text-white text-[9px] font-bold">BAN</span>}
                        </div>
                        <p className="font-extrabold text-[#0F7D4E] text-base mt-1">{Number(user.balance).toLocaleString()} <span className="text-[11px] font-medium text-[#6B7280]">Ks</span></p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button onClick={() => { setAdjustUser({ email: user.email, balance: Number(user.balance || 0) }); setAdjustAmount(''); }} className={`px-2.5 py-1.5 text-xs ${darkBtn}`}>Â±</button>
                        {isBanned ? (
                          <button onClick={() => handleRemoveBan(undefined, user.email)} className="px-2.5 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[11px] font-bold">Unban</button>
                        ) : (
                          <button onClick={() => handleAddBan(undefined, user.email, 'email')} className="px-2.5 py-1.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-[11px] font-bold">Ban</button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {totalUserPages > 1 && (
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button onClick={() => setUserPage((p) => Math.max(1, p - 1))} disabled={userPage === 1} className={`px-3.5 py-1.5 text-xs ${ghostBtn}`}>Prev</button>
                  <span className="text-xs font-semibold text-[#6B7280]">Page {userPage} of {totalUserPages}</span>
                  <button onClick={() => setUserPage((p) => Math.min(totalUserPages, p + 1))} disabled={userPage === totalUserPages} className={`px-3.5 py-1.5 text-xs ${ghostBtn}`}>Next</button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 5. PRICES & STOCK TOGGLE ==================== */}
          {activeTab === 'mapping' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className={`p-5 ${whiteCard}`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#EAECEF]">
                  <div>
                    <h2 className="text-base font-bold text-[#111827]">Price Management, FZR Sync &amp; Stock Control</h2>
                    <p className="text-xs text-[#6B7280] mt-0.5">Item á€á€…á€ºá€á€¯á€á€»á€„á€ºá€¸á€…á€® á€ˆá€±á€¸á€”á€¾á€¯á€”á€ºá€¸á€•á€¼á€„á€ºá€á€¼á€„á€ºá€¸á€”á€¾á€„á€·á€º In Stock / Out of Stock á€•á€­á€á€º/á€–á€½á€„á€·á€ºá€”á€­á€¯á€„á€ºá€•á€«á€žá€Šá€º</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={importAllFzrItems} disabled={isImportingAllFzr || isSyncingFzrPrices} className={`px-4 py-2.5 text-xs ${emeraldBtn}`}>{isImportingAllFzr ? 'Importing...' : 'ðŸ“¥ Import All FZR'}</button>
                    <button onClick={syncLiveFzrPricesNow} disabled={isSyncingFzrPrices || isImportingAllFzr} className={`px-4 py-2.5 text-xs ${ghostBtn}`}>{isSyncingFzrPrices ? 'Syncing...' : 'ðŸ”„ Sync Live'}</button>
                    <button onClick={handleSavePrices} disabled={isSaving} className={`px-5 py-2.5 text-xs ${darkBtn}`}>{isSaving ? 'Saving...' : 'ðŸ’¾ Save Prices'}</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5 items-end">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Exchange Rate (MMK / USD)</label>
                    <input type="number" value={bulkRate} onChange={(e) => setBulkRate(Number(e.target.value))} className={`w-full px-3.5 py-2.5 text-sm font-bold ${lightInput}`} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Profit Margin (%)</label>
                    <input type="number" value={bulkMargin} onChange={(e) => setBulkMargin(Number(e.target.value))} className={`w-full px-3.5 py-2.5 text-sm font-bold ${lightInput}`} />
                  </div>
                  <button onClick={applyBulkPricing} className={`py-2.5 px-5 text-xs ${ghostBtn}`}>âœ¨ Auto Calculate All</button>
                </div>

                {priceSyncNotice && <div className="mt-4 p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs font-semibold">{priceSyncNotice}</div>}
                {priceSyncDebug && <div className="mt-4 p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] text-xs font-mono break-all">{priceSyncDebug}</div>}
                {saveSuccess && <div className="mt-4 p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-bold">âœ… Saved successfully!</div>}
              </div>

              <div className={`p-5 space-y-4 ${whiteCard}`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: `All (${Object.keys(gamePrices).length})` },
                      { id: 'game', label: `ðŸŽ® Games` },
                      { id: 'voucher', label: `ðŸ’³ Vouchers` },
                      { id: 'vpn', label: `ðŸ›¡ï¸ VPN` },
                    ].map((pill) => (
                      <button key={pill.id} type="button" onClick={() => setPriceGroupFilter(pill.id as any)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${priceGroupFilter === pill.id ? 'bg-[#181A1F] border-[#181A1F] text-white' : 'bg-white border-[#E5E7EB] text-[#4B5563]'}`}>
                        {pill.label}
                      </button>
                    ))}
                  </div>
                  <input type="text" placeholder="ðŸ” Search Game or Item..." value={priceCategorySearch} onChange={(e) => setPriceCategorySearch(e.target.value)} className={`px-3.5 py-2 text-xs w-full lg:w-72 ${lightInput}`} />
                </div>

                <div className="space-y-2.5">
                  {filteredPriceEntries.map(([categoryKey, items]) => {
                    const catAliases = CATEGORY_ALIASES[categoryKey] || [categoryKey.toLowerCase()];
                    const categoryFzrOffers = fzrAllOffersCache.filter((o) => catAliases.includes(String(o.category_id).toLowerCase()));
                    const currentGroup = getGroupForCategory(categoryKey);
                    const isOpen = expandedCategory === categoryKey;
                    const oosSet = new Set(storeSettings.out_of_stock_ids || []);

                    return (
                      <div key={categoryKey} className="border border-[#EAECEF] rounded-xl overflow-hidden bg-white">
                        <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-4 bg-[#FAFBFD]">
                          <button type="button" onClick={() => setExpandedCategory(isOpen ? null : categoryKey)} className="text-left flex-1">
                            <h3 className="text-[#111827] font-bold text-sm">{categoryNames[categoryKey] || formatCategoryDisplayName(categoryKey)}</h3>
                            <p className="text-[11px] text-[#6B7280] font-mono">{categoryKey}</p>
                          </button>
                          <div className="flex items-center gap-2.5">
                            <select value={currentGroup} onChange={(e) => setCategoryGroups((prev) => ({ ...prev, [categoryKey]: e.target.value as CategoryGroup }))} className={`px-2.5 py-1.5 text-[11px] font-semibold ${lightInput}`}>
                              <option value="game">ðŸŽ® Topup Games</option>
                              <option value="voucher">ðŸ’³ Gift Card &amp; Voucher</option>
                              <option value="vpn">ðŸ›¡ï¸ VPN &amp; Apps</option>
                            </select>
                            <button type="button" onClick={() => setExpandedCategory(isOpen ? null : categoryKey)} className={`text-xs px-3 py-1.5 ${ghostBtn}`}>
                              {items.length} items {isOpen ? 'â–²' : 'â–¼'}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="p-4 border-t border-[#EAECEF] bg-white">
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                              {(items as any[]).map((item) => {
                                const itemKey = `${categoryKey}::${item.id}`;
                                const isLive = !!liveSyncedKeys[itemKey] || item.bonus === 'FZR Auto';
                                const isOos = oosSet.has(item.id);
                                return (
                                  <div key={item.id} className={`p-3.5 ${softInnerCard} ${isOos ? 'opacity-70 border-[#FECACA]' : ''}`}>
                                    <div className="flex items-center justify-between gap-2 mb-2.5">
                                      <h4 className="text-[#111827] font-bold text-xs truncate">{item.name}</h4>
                                      <div className="flex items-center gap-1 shrink-0">
                                        <button
                                          type="button"
                                          onClick={() => toggleItemOutOfStock(item.id)}
                                          className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                                            isOos ? 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]' : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                                          }`}
                                        >
                                          {isOos ? 'OUT OF STOCK' : 'IN STOCK'}
                                        </button>
                                        {isLive && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white text-[#0F7D4E] border border-[#A7F3D0]">FZR</span>}
                                      </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                      <div>
                                        <span className="text-[10px] text-[#6B7280] block mb-1">Base USD</span>
                                        <input type="text" placeholder="USD" value={item.base_usd || ''} onChange={(e) => handlePriceChange(categoryKey, item.id, e.target.value, 'base_usd')} className={`w-full py-1.5 px-2.5 text-xs font-semibold ${lightInput}`} />
                                      </div>
                                      <div>
                                        <span className="text-[10px] text-[#6B7280] block mb-1">Sell MMK</span>
                                        <input type="text" value={item.price || ''} onChange={(e) => handlePriceChange(categoryKey, item.id, e.target.value, 'price')} className={`w-full py-1.5 px-2.5 text-[#0F7D4E] text-xs font-extrabold ${lightInput}`} />
                                      </div>
                                    </div>
                                    {categoryFzrOffers.length > 0 && (
                                      <select value={manualFzrOfferLinks[itemKey] || ''} onChange={(e) => handleLinkFzrOfferToItem(categoryKey, item.id, e.target.value)} className={`mt-2 w-full py-1.5 px-2.5 text-[11px] ${lightInput}`}>
                                        <option value="">{isLive ? 'âœ“ Auto-matched FZR Offer' : 'Link FZR Offer...'}</option>
                                        {categoryFzrOffers.map((fo, i) => (
                                          <option key={i} value={`${String(fo.category_id).toLowerCase()}::${String(fo.offer_id).toLowerCase()}`}>
                                            {fo.title} (${Number(fo.usd).toFixed(4)})
                                          </option>
                                        ))}
                                      </select>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ==================== FEATURE 5: STOREFRONT CONTROLS & PROMO CODES ==================== */}
          {activeTab === 'store' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              {settingsMsg && (
                <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-bold text-[#065F46]">{settingsMsg}</div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Maintenance Mode & Payment Accounts */}
                <div className={`p-5 space-y-5 ${whiteCard}`}>
                  <div className="flex items-center justify-between pb-4 border-b border-[#F0F1F4]">
                    <div>
                      <h2 className="text-base font-bold text-[#111827]">ðŸ› ï¸ Maintenance Mode</h2>
                      <p className="text-xs text-[#6B7280]">Website Checkout á€€á€­á€¯ á€á€±á€á€¹á€á€•á€­á€á€ºá€‘á€¬á€¸á€›á€”á€º</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStoreSettings((s) => ({ ...s, maintenance_mode: !s.maintenance_mode }))}
                      className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                        storeSettings.maintenance_mode
                          ? 'bg-[#DC2626] border-[#DC2626] text-white'
                          : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#059669]'
                      }`}
                    >
                      {storeSettings.maintenance_mode ? 'ON (Shop Paused)' : 'OFF (Shop Live)'}
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Maintenance Notice Message</label>
                    <textarea
                      rows={2}
                      value={storeSettings.maintenance_message}
                      onChange={(e) => setStoreSettings((s) => ({ ...s, maintenance_message: e.target.value }))}
                      className={`w-full px-3.5 py-2.5 text-xs ${lightInput}`}
                    />
                  </div>

                  <div className="pt-2 border-t border-[#F0F1F4] space-y-3">
                    <h3 className="text-sm font-bold text-[#111827]">ðŸ’³ KPay &amp; WavePay Accounts</h3>
                    <div className={`p-3.5 space-y-2.5 ${softInnerCard}`}>
                      <p className="text-xs font-bold text-[#2563EB]">KBZPay Account</p>
                      <div className="grid grid-cols-2 gap-2">
                        <input type="text" placeholder="Account Name" value={storeSettings.kpay_name} onChange={(e) => setStoreSettings((s) => ({ ...s, kpay_name: e.target.value }))} className={`px-3 py-2 text-xs ${lightInput}`} />
                        <input type="text" placeholder="09xxxxxxxxx" value={storeSettings.kpay_phone} onChange={(e) => setStoreSettings((s) => ({ ...s, kpay_phone: e.target.value }))} className={`px-3 py-2 text-xs ${lightInput}`} />
                      </div>
                      <input type="text" placeholder="KPay QR Image URL (optional)" value={storeSettings.kpay_qr} onChange={(e) => setStoreSettings((s) => ({ ...s, kpay_qr: e.target.value }))} className={`w-full px-3 py-2 text-xs ${lightInput}`} />
                    </div>

                    <div className={`p-3.5 space-y-2.5 ${softInnerCard}`}>
                      <p className="text-xs font-bold text-[#D97706]">WavePay Account</p>
                      <div className="grid grid-cols-2 gap-2">
                        <input type="text" placeholder="Account Name" value={storeSettings.wave_name} onChange={(e) => setStoreSettings((s) => ({ ...s, wave_name: e.target.value }))} className={`px-3 py-2 text-xs ${lightInput}`} />
                        <input type="text" placeholder="09xxxxxxxxx" value={storeSettings.wave_phone} onChange={(e) => setStoreSettings((s) => ({ ...s, wave_phone: e.target.value }))} className={`px-3 py-2 text-xs ${lightInput}`} />
                      </div>
                      <input type="text" placeholder="WavePay QR Image URL (optional)" value={storeSettings.wave_qr} onChange={(e) => setStoreSettings((s) => ({ ...s, wave_qr: e.target.value }))} className={`w-full px-3 py-2 text-xs ${lightInput}`} />
                    </div>
                  </div>

                  <button onClick={() => saveStoreSettings()} disabled={savingSettings} className={`w-full py-3 text-xs ${emeraldBtn}`}>
                    {savingSettings ? 'Saving...' : 'ðŸ’¾ Save Storefront Controls'}
                  </button>
                </div>

                {/* Promo Codes Manager */}
                <div className={`p-5 space-y-4 ${whiteCard}`}>
                  <div>
                    <h2 className="text-base font-bold text-[#111827]">ðŸŽŸï¸ Promo / Discount Codes</h2>
                    <p className="text-xs text-[#6B7280]">Promotion á€€á€¯á€’á€ºá€¡á€žá€…á€º á€‘á€¯á€á€ºá€•á€±á€¸á€á€¼á€„á€ºá€¸á€”á€¾á€„á€·á€º á€–á€½á€„á€·á€º/á€•á€­á€á€º á€‘á€­á€”á€ºá€¸á€á€»á€¯á€•á€ºá€á€¼á€„á€ºá€¸</p>
                  </div>

                  <form onSubmit={handleCreatePromo} className={`p-4 space-y-3 ${softInnerCard}`}>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-[#6B7280] mb-1">Code</label>
                        <input type="text" placeholder="PAINGGYI500" value={newPromoCode} onChange={(e) => setNewPromoCode(e.target.value.toUpperCase())} className={`w-full px-3 py-2 text-xs font-bold uppercase ${lightInput}`} required />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-[#6B7280] mb-1">Type</label>
                        <select value={newPromoType} onChange={(e) => setNewPromoType(e.target.value as any)} className={`w-full px-3 py-2 text-xs font-semibold ${lightInput}`}>
                          <option value="flat">Flat (MMK)</option>
                          <option value="percent">Percent (%)</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-[#6B7280] mb-1">Discount</label>
                        <input type="number" value={newPromoVal} onChange={(e) => setNewPromoVal(e.target.value)} className={`w-full px-3 py-2 text-xs font-bold ${lightInput}`} required />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-[#6B7280] mb-1">Min Order (Ks)</label>
                        <input type="number" value={newPromoMin} onChange={(e) => setNewPromoMin(e.target.value)} className={`w-full px-3 py-2 text-xs font-bold ${lightInput}`} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-[#6B7280] mb-1">Max Uses</label>
                        <input type="number" value={newPromoMax} onChange={(e) => setNewPromoMax(e.target.value)} className={`w-full px-3 py-2 text-xs font-bold ${lightInput}`} />
                      </div>
                    </div>
                    <button type="submit" className={`w-full py-2.5 text-xs ${darkBtn}`}>+ Create Promo Code</button>
                  </form>

                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {promoCodes.length === 0 ? (
                      <p className="text-xs text-[#9CA3AF] text-center py-6">Promo Code á€™á€›á€¾á€­á€žá€±á€¸á€•á€«</p>
                    ) : (
                      promoCodes.map((p) => (
                        <div key={p.id} className={`p-3.5 flex items-center justify-between gap-2 ${softInnerCard}`}>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-extrabold text-xs text-[#111827]">{p.code}</span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669]">
                                -{p.discount_type === 'percent' ? `${p.discount_value}%` : `${Number(p.discount_value).toLocaleString()} Ks`}
                              </span>
                            </div>
                            <p className="text-[10px] text-[#6B7280] mt-0.5">
                              Min: {Number(p.min_order_mmk || 0).toLocaleString()} Ks â€¢ Used: {p.used_count || 0}/{p.max_uses}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={async () => {
                                await adminMutation({ action: 'promo_toggle', id: p.id, is_active: !p.is_active });
                                fetchStore();
                              }}
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                                p.is_active ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#059669]' : 'bg-white border-[#E5E7EB] text-[#6B7280]'
                              }`}
                            >
                              {p.is_active ? 'Active' : 'Paused'}
                            </button>
                            <button
                              onClick={async () => {
                                if (!window.confirm(`Delete ${p.code}?`)) return;
                                await adminMutation({ action: 'promo_delete', id: p.id });
                                fetchStore();
                              }}
                              className="px-2 py-1 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-[10px] font-bold"
                            >
                              ðŸ—‘ï¸
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== FEATURE 4 & 3: SECURITY AUDIT LOG, BLACKLIST & VERIFIED SLIPS ==================== */}
          {activeTab === 'security' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* User Blacklist Manager */}
                <div className={`p-5 space-y-4 ${whiteCard}`}>
                  <div>
                    <h2 className="text-base font-bold text-[#111827]">ðŸš« User &amp; Player ID Blacklist</h2>
                    <p className="text-xs text-[#6B7280]">Spam / Fake Order á€á€„á€ºá€žá€° Email á€žá€­á€¯á€·á€™á€Ÿá€¯á€á€º Game ID á€™á€»á€¬á€¸ á€•á€­á€á€ºá€‘á€¬á€¸á€›á€”á€º</p>
                  </div>
                  <form onSubmit={(e) => handleAddBan(e)} className={`p-4 space-y-2.5 ${softInnerCard}`}>
                    <div className="flex gap-2">
                      <select value={banType} onChange={(e) => setBanType(e.target.value as any)} className={`px-3 py-2 text-xs font-semibold ${lightInput}`}>
                        <option value="email">Email</option>
                        <option value="player_id">Player ID</option>
                      </select>
                      <input type="text" placeholder="zz95376probe@example.com or ID" value={banInput} onChange={(e) => setBanInput(e.target.value)} className={`flex-1 px-3 py-2 text-xs ${lightInput}`} required />
                    </div>
                    <div className="flex gap-2">
                      <input type="text" placeholder="Reason (e.g. Fake slip / Probe bot)" value={banReason} onChange={(e) => setBanReason(e.target.value)} className={`flex-1 px-3 py-2 text-xs ${lightInput}`} />
                      <button type="submit" className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold">Ban</button>
                    </div>
                  </form>

                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {blacklist.length === 0 ? (
                      <p className="text-xs text-[#9CA3AF] text-center py-6">Blacklist á€‘á€² á€œá€°á€™á€›á€¾á€­á€žá€±á€¸á€•á€«</p>
                    ) : (
                      blacklist.map((b) => (
                        <div key={b.id} className="p-3 rounded-xl bg-[#FEF2F2]/60 border border-[#FECACA] flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#991B1B] truncate">{b.identifier}</p>
                            <p className="text-[10px] text-[#B91C1C]/80">{b.type} â€¢ {b.reason}</p>
                          </div>
                          <button onClick={() => handleRemoveBan(b.id, b.identifier)} className="px-2.5 py-1 rounded-lg bg-white border border-[#E5E7EB] text-[#374151] text-[11px] font-semibold shrink-0">
                            Unban
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Verified Slips Registry */}
                <div className={`p-5 space-y-4 ${whiteCard}`}>
                  <div>
                    <h2 className="text-base font-bold text-[#111827]">ðŸ§¾ Verified Slip Ref Registry ({verifiedSlips.length})</h2>
                    <p className="text-xs text-[#6B7280]">á€…á€…á€ºá€†á€±á€¸á€•á€¼á€®á€¸á€žá€¬á€¸ KPay/WavePay Ref ID á€™á€»á€¬á€¸ (á€•á€¼á€”á€ºá€á€„á€ºá€œá€»á€¾á€„á€º Duplicate á€•á€¼á€™á€Šá€º)</p>
                  </div>
                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {verifiedSlips.length === 0 ? (
                      <p className="text-xs text-[#9CA3AF] text-center py-8">Orders / Wallet á€™á€¾ ðŸ” Check Slip á€”á€¾á€­á€•á€ºá€•á€¼á€®á€¸ á€™á€¾á€á€ºá€á€™á€ºá€¸á€á€„á€ºá€”á€­á€¯á€„á€ºá€•á€«á€žá€Šá€º</p>
                    ) : (
                      verifiedSlips.map((s) => (
                        <div key={s.id} className={`p-3 flex items-center justify-between gap-2 ${softInnerCard}`}>
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-extrabold text-[#111827]">{s.ref_id}</p>
                            <p className="text-[10px] text-[#6B7280]">
                              {s.provider} â€¢ {Number(s.amount || 0).toLocaleString()} Ks â€¢ {new Date(s.created_at).toLocaleString()}
                            </p>
                          </div>
                          <button
                            onClick={async () => {
                              if (!window.confirm(`Remove Ref ${s.ref_id}?`)) return;
                              await adminMutation({ action: 'delete_slip_ref', id: s.id });
                              fetchSecurity();
                            }}
                            className="px-2 py-1 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-[10px] font-bold"
                          >
                            ðŸ—‘ï¸
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Security Audit Log Table */}
              <div className={`${whiteCard} overflow-hidden`}>
                <div className="p-5 border-b border-[#EAECEF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-[#111827]">ðŸ›¡ï¸ Security Audit Logs</h2>
                    <p className="text-xs text-[#6B7280]">Admin Login á€™á€¾á€á€ºá€á€™á€ºá€¸áŠ IP á€œá€­á€•á€ºá€…á€¬á€”á€¾á€„á€·á€º Wallet/Order á€•á€¼á€„á€ºá€†á€„á€ºá€™á€¾á€¯á€¡á€¬á€¸á€œá€¯á€¶á€¸</p>
                  </div>
                  <input type="text" placeholder="Search action, IP, email..." value={auditSearch} onChange={(e) => setAuditSearch(e.target.value)} className={`px-3.5 py-2 text-xs sm:w-64 ${lightInput}`} />
                </div>
                <div className="overflow-x-auto max-h-96">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="sticky top-0 bg-[#F8F9FB] text-[11px] font-semibold text-[#6B7280] border-b border-[#EAECEF]">
                      <tr>
                        <th className="py-3 px-4">Time</th>
                        <th className="py-3 px-4">Action</th>
                        <th className="py-3 px-4">Admin / Target</th>
                        <th className="py-3 px-4">Details</th>
                        <th className="py-3 px-4">IP Address</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F3F6]">
                      {filteredAuditLogs.length === 0 ? (
                        <tr><td colSpan={5} className="py-8 text-center text-[#9CA3AF]">No audit logs yet.</td></tr>
                      ) : (
                        filteredAuditLogs.map((log) => {
                          const isDanger = String(log.action || '').includes('FAIL') || String(log.action || '').includes('LOCK') || String(log.action || '').includes('BAN') || String(log.action || '').includes('DELETE');
                          return (
                            <tr key={log.id} className="hover:bg-[#FAFBFD]">
                              <td className="py-2.5 px-4 whitespace-nowrap text-[11px] text-[#6B7280]">{new Date(log.created_at).toLocaleString()}</td>
                              <td className="py-2.5 px-4 whitespace-nowrap">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${isDanger ? 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]' : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'}`}>
                                  {log.action}
                                </span>
                              </td>
                              <td className="py-2.5 px-4">
                                <span className="font-bold text-[#111827]">{log.admin_user}</span>
                                {log.target && <span className="text-[#6B7280]"> â†’ {log.target}</span>}
                              </td>
                              <td className="py-2.5 px-4 text-[#374151]">{log.details}</td>
                              <td className="py-2.5 px-4 font-mono text-[11px] text-[#6B7280]">{log.ip_address || '-'}</td>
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

          {/* ==================== 6. CALCULATOR ==================== */}
          {activeTab === 'calculator' && (
            <div className={`p-6 max-w-3xl mx-auto ${whiteCard}`}>
              <h2 className="text-base font-bold text-[#111827] mb-5">Profit &amp; Margin Calculator</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`space-y-4 p-5 ${softInnerCard}`}>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B7280] uppercase mb-1.5">Exchange Rate (Ks)</label>
                    <input type="number" value={calcRate} onChange={(e) => setCalcRate(Number(e.target.value))} className={`w-full px-3.5 py-2.5 text-base font-bold ${lightInput}`} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B7280] uppercase mb-1.5">Base Cost in USD ($)</label>
                    <input type="number" placeholder="0.00" value={calcUsd} onChange={(e) => setCalcUsd(e.target.value)} className={`w-full px-3.5 py-2.5 text-base font-bold ${lightInput}`} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6B7280] uppercase mb-1.5">Selling Price in MMK (Ks)</label>
                    <input type="number" placeholder="0" value={calcSell} onChange={(e) => setCalcSell(e.target.value)} className={`w-full px-3.5 py-2.5 text-base font-bold ${lightInput}`} />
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
                          <p className="text-[11px] font-bold text-[#6B7280] uppercase">Base Cost (á€¡á€›á€„á€ºá€¸)</p>
                          <p className="text-2xl font-extrabold text-[#111827] mt-1">{costMmk > 0 ? costMmk.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} Ks</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#128A56] to-[#064328] text-white shadow-md">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] font-bold text-emerald-100 uppercase">Net Profit (á€¡á€™á€¼á€á€ºá€„á€½á€±)</p>
                            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-white text-[#0F7D4E]">{pct}%</span>
                          </div>
                          <p className="text-3xl font-extrabold mt-1.5">{profit !== 0 ? profit.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} Ks</p>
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
                <input type="text" value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} placeholder="Message Title" className={`w-full px-4 py-2.5 text-sm font-semibold ${lightInput}`} required />
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setAnnType('promo')} className={`py-2.5 rounded-xl border text-xs font-bold ${annType === 'promo' ? 'bg-[#FFFBEB] border-[#F59E0B] text-[#B45309]' : 'bg-white border-[#E5E7EB] text-[#6B7280]'}`}>ðŸŽ Promotion</button>
                  <button type="button" onClick={() => setAnnType('system')} className={`py-2.5 rounded-xl border text-xs font-bold ${annType === 'system' ? 'bg-[#ECFDF5] border-[#0F7D4E] text-[#0F7D4E]' : 'bg-white border-[#E5E7EB] text-[#6B7280]'}`}>â„¹ï¸ System Update</button>
                </div>
                <textarea value={annMessage} onChange={(e) => setAnnMessage(e.target.value)} placeholder="Detailed Message..." rows={5} className={`w-full px-4 py-3 text-sm ${lightInput}`} required />
                <button type="submit" disabled={isSendingAnn} className={`w-full py-3 text-sm ${emeraldBtn}`}>{isSendingAnn ? 'Sending...' : 'ðŸ“¢ Send Broadcast Now'}</button>
              </form>
            </div>
          )}

          {/* ==================== 8. JCPLAY AUTO ==================== */}
          {activeTab === 'jcplay' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#128A56] to-[#064328] text-white shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-emerald-100">JCPlay Balance (USD)</p>
                  <p className="text-3xl font-extrabold mt-1.5">{jcBalanceUsd !== null ? `$${jcBalanceUsd.toFixed(3)}` : '---'}</p>
                </div>
                <div className={`p-5 ${whiteCard}`}>
                  <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Rate (MMK / USD)</label>
                  <input type="number" value={jcRateMmk} onChange={(e) => setJcRateMmk(Number(e.target.value) || 4500)} className={`w-full px-3.5 py-2 text-sm font-bold ${lightInput}`} />
                </div>
                <div className={`p-5 ${whiteCard}`}>
                  <label className="block text-[11px] font-bold uppercase text-[#6B7280] mb-1.5">Profit Margin (%)</label>
                  <input type="number" value={jcProfitPct} onChange={(e) => setJcProfitPct(Number(e.target.value) || 0)} className={`w-full px-3.5 py-2 text-sm font-bold ${lightInput}`} />
                </div>
              </div>
              {jcStatusMsg && <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-semibold text-[#065F46]">{jcStatusMsg}</div>}
              <div className={`p-5 space-y-4 ${whiteCard}`}>
                <div className="flex flex-col sm:flex-row gap-3">
                  <select value={jcSelectedProduct} onChange={(e) => { setJcSelectedProduct(e.target.value); fetchJcplayData(e.target.value); }} className={`flex-1 px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}>
                    <option value="smileonecode">smileonecode (Smile One Code)</option>
                    <option value="smilecoinbr">smilecoinbr (Smile Coin BR)</option>
                    <option value="smilecoinph">smilecoinph (Smile Coin PH)</option>
                    <option value="smilecoinru">smilecoinru (Smile Coin RU)</option>
                    <option value="hokbr">hokbr (Honor of Kings BR)</option>
                    <option value="pubgmobileph">pubgmobileph (PUBG Mobile PH)</option>
                  </select>
                  <button onClick={() => fetchJcplayData()} disabled={jcLoadingPrices} className={`px-4 py-2.5 text-xs ${ghostBtn}`}>{jcLoadingPrices ? 'Loading...' : 'ðŸ”„ Refresh'}</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {jcProducts.map((p: any) => {
                    const costUsd = Number(p.price || 0);
                    const sellMmk = Math.ceil((costUsd * jcRateMmk * (1 + jcProfitPct / 100)) / 100) * 100;
                    const profitMmk = sellMmk - Math.ceil(costUsd * jcRateMmk);
                    return (
                      <div key={p.id} onClick={() => setJcSelectedPkgId(String(p.id))} className={`p-3.5 rounded-xl border cursor-pointer ${String(p.id) === String(jcSelectedPkgId) ? 'bg-[#ECFDF5] border-[#0F7D4E]' : 'bg-[#F8F9FB] border-[#ECEEF2]'}`}>
                        <div className="flex justify-between text-xs font-bold">
                          <span>{p.spu}</span>
                          <span className="font-mono text-[#0F7D4E]">${costUsd.toFixed(3)}</span>
                        </div>
                        <div className="mt-2 pt-2 border-t border-[#E5E7EB] flex justify-between text-[11px]">
                          <span>Sell: <strong>{sellMmk.toLocaleString()} Ks</strong></span>
                          <span className="text-[#059669] font-bold">+{profitMmk.toLocaleString()} Ks</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <form onSubmit={handleJcplayDirectOrder} className={`p-5 space-y-4 ${whiteCard}`}>
                  <h3 className="text-sm font-bold text-[#111827]">ðŸŽŸï¸ Direct Code Generator</h3>
                  <select value={jcSelectedPkgId} onChange={(e) => setJcSelectedPkgId(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}>
                    {jcProducts.map((p: any) => <option key={p.id} value={String(p.id)}>{p.spu} (${Number(p.price || 0).toFixed(3)})</option>)}
                  </select>
                  <input type="text" value={jcAccountInfo} onChange={(e) => setJcAccountInfo(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`} />
                  <button type="submit" disabled={jcOrdering || !jcSelectedPkgId} className={`w-full py-3 text-xs ${emeraldBtn}`}>{jcOrdering ? 'Buying...' : 'Buy Now & Get Code'}</button>
                  {jcIssuedCodes.length > 0 && (
                    <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-2">
                      {jcIssuedCodes.map((code, i) => <div key={i} className="p-2 rounded-lg bg-white font-mono text-xs font-extrabold select-all break-all">{code}</div>)}
                      <button type="button" onClick={() => { navigator.clipboard.writeText(jcIssuedCodes.join('\n')); setJcCopied(true); setTimeout(() => setJcCopied(false), 2000); }} className={`px-3 py-1.5 text-xs ${emeraldBtn}`}>
                        {jcCopied ? 'Copied âœ“' : 'Copy Code'}
                      </button>
                      {jcLastOrderId && <p className="text-[10px] font-mono text-[#6B7280]">ID: {jcLastOrderId}</p>}
                    </div>
                  )}
                </form>
                <div className={`p-5 space-y-4 ${whiteCard}`}>
                  <h3 className="text-sm font-bold text-[#111827]">ðŸ” Query JCPlay Order</h3>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Order ID" value={jcQueryOrderId} onChange={(e) => setJcQueryOrderId(e.target.value)} className={`flex-1 px-3.5 py-2.5 text-xs ${lightInput}`} />
                    <button type="button" onClick={handleJcplayQueryOrder} className={`px-4 py-2.5 text-xs ${darkBtn}`}>Query</button>
                  </div>
                  {jcQueryResult && <pre className="p-3 rounded-xl bg-[#F8F9FB] border border-[#E5E7EB] text-[11px] font-mono overflow-x-auto max-h-60">{JSON.stringify(jcQueryResult, null, 2)}</pre>}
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
                  <p className="text-3xl font-extrabold mt-1.5">{fzrBalanceUsd !== null ? `$${fzrBalanceUsd.toFixed(3)}` : '---'}</p>
                </div>
                <div className={`p-5 flex items-center justify-between gap-4 ${whiteCard}`}>
                  <div>
                    <p className="text-sm font-bold text-[#111827]">FazerCards Live API</p>
                    <p className="text-xs text-[#6B7280] mt-1">{fzrBalanceUsd !== null ? 'Connected.' : 'Click Refresh to sync.'}</p>
                  </div>
                  <button onClick={fetchFzrCatalog} disabled={fzrLoadingCatalog} className={`px-4 py-2.5 text-xs ${ghostBtn}`}>{fzrLoadingCatalog ? 'Loading...' : 'ðŸ”„ Refresh'}</button>
                </div>
              </div>
              {fzrStatusMsg && <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-semibold text-[#065F46]">{fzrStatusMsg}</div>}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <form onSubmit={handleFzrAutoOrder} className={`p-5 space-y-4 ${whiteCard}`}>
                  <h3 className="text-sm font-bold text-[#111827]">âš¡ Direct Admin Top-up Order</h3>
                  {fzrCategories.length > 0 ? (
                    <select value={fzrCategoryId} onChange={(e) => { setFzrCategoryId(e.target.value); fetchFzrOffers(e.target.value); }} className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}>
                      {fzrCategories.map((c: any, idx: number) => <option key={idx} value={String(c.category_id || c.id)}>{c.name || c.title || c.id}</option>)}
                    </select>
                  ) : (
                    <input type="text" placeholder="category_id" value={fzrCategoryId} onChange={(e) => setFzrCategoryId(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs ${lightInput}`} />
                  )}
                  {fzrOffers.length > 0 ? (
                    <select value={fzrOfferId} onChange={(e) => setFzrOfferId(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs font-semibold ${lightInput}`}>
                      {fzrOffers.map((o: any, idx: number) => <option key={idx} value={String(o.offer_id || o.id)}>{o.name || o.title || o.id}</option>)}
                    </select>
                  ) : (
                    <input type="text" placeholder="offer_id" value={fzrOfferId} onChange={(e) => setFzrOfferId(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs ${lightInput}`} />
                  )}
                  <div className="grid grid-cols-3 gap-2">
                    <input type="text" placeholder="Player ID" value={fzrField1} onChange={(e) => setFzrField1(e.target.value)} className={`px-3 py-2 text-xs ${lightInput}`} />
                    <input type="text" placeholder="Zone ID" value={fzrField2} onChange={(e) => setFzrField2(e.target.value)} className={`px-3 py-2 text-xs ${lightInput}`} />
                    <input type="text" placeholder="Extra" value={fzrField3} onChange={(e) => setFzrField3(e.target.value)} className={`px-3 py-2 text-xs ${lightInput}`} />
                  </div>
                  <button type="submit" disabled={fzrOrdering} className={`w-full py-3 text-xs ${emeraldBtn}`}>{fzrOrdering ? 'Submitting...' : 'Submit Auto Top-up Order'}</button>
                  {fzrOrderResult && <pre className="p-3 rounded-xl bg-[#F8F9FB] border border-[#E5E7EB] text-[11px] font-mono overflow-x-auto max-h-56">{JSON.stringify(fzrOrderResult, null, 2)}</pre>}
                </form>
                <div className={`p-5 space-y-4 ${whiteCard}`}>
                  <h3 className="text-sm font-bold text-[#111827]">ðŸ” Query FazerCards Order</h3>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Order ID" value={fzrQueryOrderId} onChange={(e) => setFzrQueryOrderId(e.target.value)} className={`flex-1 px-3.5 py-2.5 text-xs ${lightInput}`} />
                    <button type="button" onClick={handleFzrQueryOrder} className={`px-4 py-2.5 text-xs ${darkBtn}`}>Query</button>
                  </div>
                  {fzrQueryResult && <pre className="p-3 rounded-xl bg-[#F8F9FB] border border-[#E5E7EB] text-[11px] font-mono overflow-x-auto max-h-60">{JSON.stringify(fzrQueryResult, null, 2)}</pre>}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==================== FEATURE 3: SLIP LIGHTBOX + AI DUPLICATE CHECKER ==================== */}
      {slipModal && (
        <div onClick={() => setSlipModal(null)} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="max-w-3xl w-full bg-white border border-[#EAECEF] rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex flex-col gap-2">
              <img src={slipModal.url} alt="Payment Slip" className="w-full max-h-[60vh] object-contain rounded-xl bg-[#F8F9FB] border border-[#EAECEF]" />
              <a href={slipModal.url} target="_blank" rel="noopener noreferrer" className={`py-2 text-center text-xs ${ghostBtn}`}>
                Open Original â†—
              </a>
            </div>

            <div className="flex flex-col justify-between space-y-3">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-[#111827]">ðŸ” Slip Duplicate Checker</h3>
                  <button onClick={() => setSlipModal(null)} className="text-xs font-bold text-[#6B7280] hover:text-[#111827]">âœ•</button>
                </div>

                {slipModal.expectedAmount ? (
                  <p className="text-xs text-[#6B7280]">
                    Expected Amount: <strong className="text-[#111827]">{slipModal.expectedAmount.toLocaleString()} Ks</strong>
                  </p>
                ) : null}

                <button onClick={() => runSlipCheck(false)} disabled={slipCheckLoading} className={`w-full py-2.5 text-xs ${emeraldBtn}`}>
                  {slipCheckLoading ? 'Scanning Receipt...' : 'ðŸ¤– AI Auto-Scan Slip & Check Duplicate'}
                </button>

                {/* Duplicate Alert Banner */}
                {slipCheckResult?.duplicate && (
                  <div className="p-3.5 rounded-xl bg-[#FEF2F2] border-2 border-[#DC2626] text-[#991B1B] space-y-1">
                    <p className="text-xs font-black">ðŸš¨ DUPLICATE SLIP DETECTED!</p>
                    <p className="text-[11px]">
                      Ref ID <strong className="font-mono">{slipCheckResult.existingSlip?.ref_id}</strong> á€€á€­á€¯{' '}
                      {new Date(slipCheckResult.existingSlip?.created_at).toLocaleString()} á€™á€¾á€¬ á€¡á€žá€¯á€¶á€¸á€•á€¼á€¯á€•á€¼á€®á€¸á€žá€¬á€¸ á€–á€¼á€…á€ºá€”á€±á€•á€«á€žá€Šá€ºá‹
                    </p>
                  </div>
                )}

                {slipCheckResult && !slipCheckResult.duplicate && slipCheckResult.ok && (
                  <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs space-y-1">
                    <p className="font-bold">âœ… No Duplicate Found</p>
                    {slipCheckResult.message && <p className="text-[11px]">{slipCheckResult.message}</p>}
                    {slipCheckResult.extracted?.amount > 0 && (
                      <p className="text-[11px]">
                        AI Read: <strong>{slipCheckResult.extracted.provider}</strong> â€¢{' '}
                        <strong>{Number(slipCheckResult.extracted.amount).toLocaleString()} Ks</strong>
                      </p>
                    )}
                    {slipCheckResult.extracted?.sender && <p className="text-[11px]">Sender: {slipCheckResult.extracted.sender}</p>}
                  </div>
                )}

                {slipCheckResult?.error && (
                  <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] text-xs">{slipCheckResult.error}</div>
                )}

                {/* Manual Ref ID Check & Save */}
                <div className={`p-3.5 space-y-2.5 ${softInnerCard}`}>
                  <p className="text-[11px] font-bold uppercase text-[#6B7280]">Transaction Ref ID (Manual / AI)</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ref ID (e.g. 0100349281)"
                      value={manualSlipRef}
                      onChange={(e) => setManualSlipRef(e.target.value.toUpperCase())}
                      className={`flex-1 px-3 py-2 text-xs font-mono font-bold ${lightInput}`}
                    />
                    <button type="button" onClick={() => runSlipCheck(true)} disabled={slipCheckLoading} className={`px-3 py-2 text-xs ${ghostBtn}`}>
                      Check
                    </button>
                  </div>
                  <select value={manualSlipProvider} onChange={(e) => setManualSlipProvider(e.target.value)} className={`w-full px-3 py-2 text-xs font-semibold ${lightInput}`}>
                    <option value="KBZPay">KBZPay</option>
                    <option value="WavePay">WavePay</option>
                    <option value="AYA Pay">AYA Pay</option>
                  </select>
                  <button type="button" onClick={saveVerifiedSlipRef} className={`w-full py-2 text-xs ${darkBtn}`}>
                    ðŸ’¾ Mark Ref ID as Used (Prevent Reuse)
                  </button>
                  {slipSaveMsg && <p className="text-[11px] font-bold text-[#0F7D4E]">{slipSaveMsg}</p>}
                </div>
              </div>

              <button onClick={() => setSlipModal(null)} className={`w-full py-2.5 text-xs ${ghostBtn}`}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== WALLET ADJUST MODAL ==================== */}
      {adjustUser && (
        <div onClick={() => setAdjustUser(null)} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="max-w-sm w-full bg-white border border-[#EAECEF] rounded-2xl p-5 space-y-4 shadow-2xl">
            <div>
              <h3 className="text-sm font-extrabold text-[#111827]">Adjust User Wallet</h3>
              <p className="text-xs text-[#6B7280] truncate mt-0.5">{adjustUser.email}</p>
              <p className="text-sm font-extrabold text-[#0F7D4E] mt-1">Current: {adjustUser.balance.toLocaleString()} Ks</p>
            </div>
            <input type="number" placeholder="Amount (Ks)" value={adjustAmount} onChange={(e) => setAdjustAmount(e.target.value)} className={`w-full px-3.5 py-2.5 text-sm font-bold ${lightInput}`} />
            <div className="grid grid-cols-2 gap-2.5">
              <button disabled={isAdjustingWallet} onClick={() => handleManualWalletAdjust('add')} className={`py-2.5 text-xs ${emeraldBtn}`}>+ Add Balance</button>
              <button disabled={isAdjustingWallet} onClick={() => handleManualWalletAdjust('sub')} className="py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold">- Deduct</button>
            </div>
            <button onClick={() => setAdjustUser(null)} className={`w-full py-2 text-xs ${ghostBtn}`}>Cancel</button>
          </div>
        </div>
      )}
    </main>
  );
}
