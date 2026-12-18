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

type SectionIconId =
  | 'store'
  | 'overview'
  | 'net_profit'
  | 'month_profit'
  | 'wallet_deposits'
  | 'wallets_apis'
  | 'cash_flow'
  | 'recent_activities';

function SectionIcon({
  id,
  isDark,
  sizeClass = 'w-11 h-11',
  className = '',
}: {
  id: SectionIconId;
  isDark: boolean;
  sizeClass?: string;
  className?: string;
}) {
  const styles: Record<SectionIconId, string> = {
    store: isDark
      ? 'bg-[#5364F7]/20 text-[#8B98FF] border border-[#5364F7]/30'
      : 'bg-[#EEF0FF] text-[#5364F7] border border-[#5364F7]/20',
    overview:
      'bg-gradient-to-br from-[#5364F7] to-[#635BFF] text-white shadow-[0_6px_18px_rgba(83,100,247,0.32)]',
    net_profit:
      'bg-white/15 text-white border border-white/25 backdrop-blur-sm',
    month_profit: isDark
      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
      : 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]',
    wallet_deposits: isDark
      ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30'
      : 'bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]',
    wallets_apis: isDark
      ? 'bg-violet-500/15 text-violet-400 border border-violet-500/30'
      : 'bg-[#F5F3FF] text-[#7C3AED] border border-[#DDD6FE]',
    cash_flow: isDark
      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
      : 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]',
    recent_activities: isDark
      ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/30'
      : 'bg-[#EEF2FF] text-[#4F46E5] border border-[#C7D2FE]',
  };

  const icons: Record<SectionIconId, React.ReactNode> = {
    store: (
      <>
        <path d="M3 9l1.5-5h15L21 9" />
        <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
        <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
        <path d="M10 21v-5a2 2 0 0 1 4 0v5" />
      </>
    ),
    overview: (
      <>
        <path d="M3 3v18h18" />
        <rect x="7" y="12" width="3" height="6" rx="1" />
        <rect x="12" y="8" width="3" height="10" rx="1" />
        <rect x="17" y="5" width="3" height="13" rx="1" />
      </>
    ),
    net_profit: (
      <>
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </>
    ),
    month_profit: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M9 15l2 2 4-4" />
      </>
    ),
    wallet_deposits: (
      <>
        <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5" />
        <circle cx="16.5" cy="13.5" r="1.5" fill="currentColor" stroke="none" />
      </>
    ),
    wallets_apis: (
      <>
        <rect x="2" y="3" width="20" height="8" rx="2" />
        <rect x="2" y="13" width="20" height="8" rx="2" />
        <line x1="6" y1="7" x2="6.01" y2="7" />
        <line x1="6" y1="17" x2="6.01" y2="17" />
        <line x1="10" y1="7" x2="18" y2="7" />
        <line x1="10" y1="17" x2="14" y2="17" />
      </>
    ),
    cash_flow: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    recent_activities: (
      <>
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 14" />
      </>
    ),
  };

  return (
    <div
      className={`${sizeClass} rounded-2xl flex items-center justify-center shrink-0 ${styles[id]} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
      >
        {icons[id]}
      </svg>
    </div>
  );
}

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
  maintenance_message: 'ဆိုင်စနစ် ခေတ္တပြုပြင်နေပါသည်။ မကြာမီ ပြန်လည်ဖွင့်လှစ်ပါမည်။',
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

function getStatusMeta(status: string, isDark: boolean) {
  const s = String(status || '').toLowerCase();
  if (s === 'done' || s === 'success' || s === 'completed') {
    return {
      label: 'Completed',
      dot: 'bg-[#10B981]',
      text: isDark ? 'text-emerald-400' : 'text-[#059669]',
      pill: isDark
        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
        : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
    };
  }
  if (s === 'pending') {
    return {
      label: 'Pending',
      dot: 'bg-[#F59E0B]',
      text: isDark ? 'text-amber-400' : 'text-[#D97706]',
      pill: isDark
        ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
        : 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]',
    };
  }
  if (s === 'approved' || s === 'processing') {
    return {
      label: 'In Progress',
      dot: 'bg-[#3B82F6]',
      text: isDark ? 'text-blue-400' : 'text-[#2563EB]',
      pill: isDark
        ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
        : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]',
    };
  }
  if (s === 'refunded') {
    return {
      label: 'Refunded',
      dot: 'bg-[#6366F1]',
      text: isDark ? 'text-indigo-400' : 'text-[#4F46E5]',
      pill: isDark
        ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
        : 'bg-[#EEF2FF] text-[#4F46E5] border-[#C7D2FE]',
    };
  }
  return {
    label: status || 'Failed',
    dot: 'bg-[#EF4444]',
    text: isDark ? 'text-red-400' : 'text-[#DC2626]',
    pill: isDark
      ? 'bg-red-500/15 text-red-300 border-red-500/30'
      : 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]',
  };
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

function formatSignedMmk(n: number) {
  const val = Math.round(Number(n) || 0);
  if (val > 0) return `+${val.toLocaleString()}`;
  if (val < 0) return `-${Math.abs(val).toLocaleString()}`;
  return '0';
}

export default function AdminPanel() {
  const [isDark, setIsDark] = useState(false);

  const [authChecking, setAuthChecking] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState('Admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
  const [manualFzrOfferLinks, setManualFzrOfferLinks] = useState<Record<string, string>>({});
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Slip Duplicate & AI Checker State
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

  // Security Audit Log & Blacklist State
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [blacklist, setBlacklist] = useState<any[]>([]);
  const [banInput, setBanInput] = useState('');
  const [banType, setBanType] = useState<'email' | 'player_id'>('email');
  const [banReason, setBanReason] = useState('');
  const [auditSearch, setAuditSearch] = useState('');

  // Storefront Controls & Promo Codes State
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

  // JCPlay States (String inputs so user can clear & edit freely)
  const [jcSelectedProduct, setJcSelectedProduct] = useState('smileonecode');
  const [jcProducts, setJcProducts] = useState<any[]>([]);
  const [jcBalanceUsd, setJcBalanceUsd] = useState<number | null>(null);
  const [jcRateMmk, setJcRateMmk] = useState('4500');
  const [jcProfitPct, setJcProfitPct] = useState('3');
  const [jcSavingToSite, setJcSavingToSite] = useState(false);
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

  // Load Theme Preference
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('painggyi_admin_theme');
      if (savedTheme === 'dark') setIsDark(true);
    } catch {}
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('painggyi_admin_theme', next ? 'dark' : 'light');
      } catch {}
      return next;
    });
  };

  // Theme-Aware Design Tokens (Milk & Blueberry + Emerald Profit Accents)
  const t = {
    pageBg: isDark ? 'bg-[#0B0E17] text-slate-100' : 'bg-[#F5F6FA] text-[#111827]',
    loginBg: isDark ? 'bg-[#0A0D16] text-slate-100' : 'bg-[#EEF0F7] text-[#111827]',
    surface: isDark ? 'bg-[#121726] border-[#222B42]' : 'bg-white border-[#EAECEF]',
    card: isDark
      ? 'bg-[#121726] border border-[#222B42] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.35)]'
      : 'bg-white border border-[#EAECEF] rounded-2xl shadow-[0_1px_3px_rgba(16,24,40,0.04)]',
    innerCard: isDark
      ? 'bg-[#192035] border border-[#283350] rounded-xl'
      : 'bg-[#F7F8FC] border border-[#ECEEF5] rounded-xl',
    input: isDark
      ? 'bg-[#0E1320] border border-[#2A3552] rounded-xl text-slate-100 placeholder-slate-500 focus:border-[#6374FF] focus:ring-2 focus:ring-[#6374FF]/25 outline-none transition-all'
      : 'bg-white border border-[#E2E6EC] rounded-xl text-[#111827] placeholder-[#9CA3AF] focus:border-[#5364F7] focus:ring-2 focus:ring-[#5364F7]/15 outline-none transition-all',
    brandBtn:
      'bg-gradient-to-r from-[#5364F7] to-[#635BFF] hover:from-[#4656E8] hover:to-[#544BEE] text-white font-semibold rounded-xl shadow-[0_6px_18px_rgba(83,100,247,0.28)] transition-all active:scale-[0.98] disabled:opacity-50',
    emeraldBtn:
      'bg-[#0F7D4E] hover:bg-[#0B663F] text-white font-semibold rounded-xl shadow-sm transition-all active:scale-[0.98] disabled:opacity-50',
    darkBtn: isDark
      ? 'bg-[#5364F7] hover:bg-[#4656E8] text-white font-semibold rounded-xl shadow-sm transition-all active:scale-[0.98] disabled:opacity-50'
      : 'bg-gradient-to-r from-[#181A1F] to-[#2B2F38] hover:opacity-95 text-white font-semibold rounded-xl shadow-sm transition-all active:scale-[0.98] disabled:opacity-50',
    ghostBtn: isDark
      ? 'bg-[#192035] hover:bg-[#232C46] text-slate-200 border border-[#2B3756] font-semibold rounded-xl transition-all'
      : 'bg-white hover:bg-[#F3F4F8] text-[#374151] border border-[#E5E7EB] font-semibold rounded-xl transition-all',
    textMain: isDark ? 'text-slate-100' : 'text-[#111827]',
    textSub: isDark ? 'text-slate-400' : 'text-[#6B7280]',
    textMuted: isDark ? 'text-slate-500' : 'text-[#9CA3AF]',
    textAccent: isDark ? 'text-emerald-400' : 'text-[#0F7D4E]',
    textBrand: isDark ? 'text-[#8B98FF]' : 'text-[#5364F7]',
    divider: isDark ? 'border-[#222B42]' : 'border-[#EAECEF]',
    softDivider: isDark ? 'border-[#1C2438]' : 'border-[#F0F1F4]',
    divideY: isDark ? 'divide-[#1C2438]' : 'divide-[#F1F3F6]',
    tableHead: isDark ? 'bg-[#161D30] text-slate-400 border-[#222B42]' : 'bg-[#F8F9FC] text-[#6B7280] border-[#EAECEF]',
    tableRowHover: isDark ? 'hover:bg-[#192035]/70' : 'hover:bg-[#FAFBFD]',
    noticeOk: isDark
      ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300'
      : 'bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46]',
    noticeWarn: isDark
      ? 'bg-amber-500/15 border border-amber-500/30 text-amber-300'
      : 'bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E]',
    noticeDanger: isDark
      ? 'bg-red-500/15 border border-red-500/40 text-red-300'
      : 'bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626]',
    preBox: isDark
      ? 'bg-[#0B0E17] border border-[#24304B] text-indigo-300'
      : 'bg-[#F8F9FC] border border-[#E5E7EB] text-[#111827]',
  };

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

  const fetchJcplayData = async (productCode = jcSelectedProduct, forceRefresh = false) => {
    setJcLoadingPrices(true);
    setJcStatusMsg('');
    try {
      const refreshQuery = forceRefresh ? '&refresh=1' : '';
      const res = await fetch(
        `/api/admin/jcplay?product=${encodeURIComponent(productCode)}${refreshQuery}`,
        { credentials: 'same-origin', cache: 'no-store' }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setJcStatusMsg(data.error || 'JCPlay Live data ဆွဲယူ၍ မရပါ။');
        return;
      }

      const rawPoints =
        data?.pointsRes?.data?.smile_points ??
        data?.balanceRes?.data?.smile_points ??
        data?.pointsRes?.smile_points;
      if (rawPoints !== undefined && rawPoints !== null && !Number.isNaN(Number(rawPoints))) {
        setJcBalanceUsd(Number(rawPoints));
      }

      const rawListData = data?.listRes?.data;
      const list = Array.isArray(rawListData?.data?.product)
        ? rawListData.data.product
        : Array.isArray(rawListData?.product)
          ? rawListData.product
          : [];

      setJcProducts(list);
      setJcSelectedPkgId(list.length > 0 ? String(list[0].id) : '');

      if (data?.listRes?.status && data.listRes.status !== 200) {
        setJcStatusMsg(`⚠️ JCPlay List Error (${data.listRes.status}): ${rawListData?.message || 'Unavailable'}`);
      }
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

  // ==================== REAL NET PROFIT ENGINE ====================
  const { costByCatAndName, costByUniqueName } = useMemo(() => {
    const byCat = new Map<string, number>();
    const nameCounts = new Map<string, number>();
    const byName = new Map<string, number>();

    Object.entries(gamePrices).forEach(([cat, items]) => {
      const normCat = normalizeLabel(cat);
      (items as any[]).forEach((it) => {
        const usd = Number(it.base_usd || 0);
        const normName = normalizeLabel(it.name || '');
        if (usd > 0 && normName) {
          byCat.set(`${normCat}::${normName}`, usd);
          nameCounts.set(normName, (nameCounts.get(normName) || 0) + 1);
          byName.set(normName, usd);
        }
      });
    });

    const uniqueName = new Map<string, number>();
    byName.forEach((usd, key) => {
      if (nameCounts.get(key) === 1) uniqueName.set(key, usd);
    });

    return { costByCatAndName: byCat, costByUniqueName: uniqueName };
  }, [gamePrices]);

  const computeOrderEconomics = (order: any) => {
    const sell = Number(order.price) || 0;
    if (sell <= 0) return { sell: 0, cost: 0, profit: 0, exact: true };

    if (Number(order.cost_mmk) > 0) {
      const cost = Number(order.cost_mmk);
      return { sell, cost, profit: sell - cost, exact: true };
    }

    const normGame = normalizeLabel(order.game_name || '');
    const normItem = normalizeLabel(order.item_name || '');
    let matchedUsd: number | undefined;

    if (normGame && normItem) {
      costByCatAndName.forEach((usd, k) => {
        if (matchedUsd) return;
        const [catNorm, itemNorm] = k.split('::');
        if (itemNorm === normItem && (catNorm.includes(normGame) || normGame.includes(catNorm))) {
          matchedUsd = usd;
        }
      });
    }
    if (!matchedUsd && normItem) {
      matchedUsd = costByUniqueName.get(normItem);
    }

    if (matchedUsd && matchedUsd > 0) {
      const cost = Math.round(matchedUsd * bulkRate);
      if (cost > 0 && cost <= sell * 1.05) {
        return { sell, cost, profit: sell - cost, exact: true };
      }
    }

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
      const ts = new Date(order.created_at).getTime();
      const s = String(order.status || '').toLowerCase();
      if (s === 'pending') pendingOrders++;
      else if (s === 'done' || s === 'success' || s === 'completed') {
        doneOrdersCount++;
        const econ = computeOrderEconomics(order);
        totalSales += econ.sell;
        totalProfit += econ.profit;
        if (ts >= startOfToday) {
          todaySales += econ.sell;
          todayProfit += econ.profit;
        }
        if (ts >= startOfMonth) {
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
      doneOrdersCount,
      totalOrdersCount: orders.length,
    };
  }, [orders, walletTopups, costByCatAndName, costByUniqueName, bulkRate, bulkMargin]);

  const cashFlowBars = useMemo(() => {
    const now = new Date();
    const completedOrders = orders.filter((o) => {
      const s = String(o.status || '').toLowerCase();
      return s === 'done' || s === 'success' || s === 'completed';
    });

    if (chartMode === 'daily') {
      const days: { label: string; fullLabel: string; total: number; profit: number; count: number }[] = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        const dayEnd = dayStart + 86400000;
        let total = 0, profit = 0, count = 0;
        completedOrders.forEach((o) => {
          const ts = new Date(o.created_at).getTime();
          if (ts >= dayStart && ts < dayEnd) {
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
  }, [orders, chartMode, costByCatAndName, costByUniqueName, bulkRate, bulkMargin]);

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

  // ==================== SLIP CHECKER ACTIONS ====================
  const openSlipChecker = (url: string, meta?: { orderId?: string; walletId?: string; expectedAmount?: number }) => {
    setSlipModal({ url, ...meta });
    setSlipCheckResult(null);
    setManualSlipRef('');
    setSlipSaveMsg('');
  };

  const runSlipCheck = async (useManual = false) => {
    if (!slipModal) return;
    if (useManual && !manualSlipRef.trim()) return alert('Ref ID ထည့်ပါ။');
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
    if (!manualSlipRef.trim()) return alert('Ref ID ထည့်ပါ။');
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
      setSlipSaveMsg('✅ Ref ID ကို Verified Database ထဲ မှတ်တမ်းတင်ပြီးပါပြီ (ပြန်သုံးလျှင် Duplicate ပြပါမည်)။');
      fetchSecurity();
    } catch (err: any) {
      setSlipSaveMsg('❌ ' + err.message);
    }
  };

  // ==================== BLACKLIST ACTIONS ====================
  const bannedSet = useMemo(() => {
    const s = new Set<string>();
    blacklist.forEach((b) => s.add(String(b.identifier || '').toLowerCase()));
    return s;
  }, [blacklist]);

  const handleAddBan = async (e?: React.FormEvent, quickIdentifier?: string, quickType: 'email' | 'player_id' = 'email') => {
    if (e) e.preventDefault();
    const target = (quickIdentifier ?? banInput).trim().toLowerCase();
    if (!target) return alert('Email သို့မဟုတ် Player ID ထည့်ပါ။');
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
    if (!window.confirm('Ban ဖြုတ်ပေးမည်မှာ သေချာပါသလား?')) return;
    try {
      await adminMutation({ action: 'blacklist_remove', id, identifier });
      fetchSecurity();
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  // ==================== STOREFRONT CONTROLS & PROMO ACTIONS ====================
  const saveStoreSettings = async (overrideSettings?: StoreSettings) => {
    setSavingSettings(true);
    setSettingsMsg('');
    const payload = overrideSettings || storeSettings;
    try {
      await adminMutation({ action: 'save_store_settings', settings: payload });
      setStoreSettings(payload);
      setSettingsMsg('✅ Storefront Settings သိမ်းဆည်းပြီးပါပြီ!');
      setTimeout(() => setSettingsMsg(''), 3000);
    } catch (err: any) {
      setSettingsMsg('❌ ' + err.message);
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
    if (!newPromoCode.trim()) return alert('Promo Code ထည့်ပါ။');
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

  // ==================== AUTH & CORE ACTIONS ====================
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
      alert('⏳ Bot သို့ အော်ဒါပို့နေပါသည်... ကျေးဇူးပြု၍ ခေတ္တစောင့်ပါ။');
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
      if (result.success) alert('✅ ' + result.message);
      else {
        alert('❌ Bot Error: ' + (result.message || result.error));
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
    if (!window.confirm('သေချာပြီလား? အော်ဒါကို ဖျက်ပစ်ပါမည်။')) return;
    try {
      await adminMutation({ action: 'delete_order', id });
      fetchOrders();
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const refundOrder = async (order: any) => {
    if (!order.user_email) return alert('ဒီအော်ဒါက Email မပါတဲ့အတွက် Wallet ထဲ ငွေပြန်အမ်းလို့ မရပါ။');
    if (!window.confirm(`${order.user_email} ရဲ့ Wallet သို့ ငွေ ${order.price} Ks ပြန်အမ်းမည်မှာ သေချာပါသလား?`)) return;
    try {
      await adminMutation({ action: 'refund_order', id: order.id });
      alert('✅ ငွေပြန်အမ်းခြင်း (Refund) အောင်မြင်ပါသည်!');
      fetchOrders();
      fetchUsers();
    } catch (err: any) {
      alert('Error refunding: ' + err.message);
    }
  };

  const approveWalletTopup = async (id: string, email: string, amount: number) => {
    if (!window.confirm(`${email} သို့ ငွေ ${amount} Ks ဖြည့်သွင်းပေးမည်မှာ သေချာပါသလား?`)) return;
    try {
      await adminMutation({ action: 'approve_wallet', id });
      fetchWalletTopups();
      fetchUsers();
      alert('✅ Wallet သို့ ငွေဖြည့်သွင်းခြင်း အောင်မြင်ပါသည်!');
    } catch (err: any) {
      alert('Error approving wallet: ' + err.message);
    }
  };

  const deleteWalletTopup = async (id: string) => {
    if (!window.confirm('ငွေဖြည့်မှတ်တမ်းကို ဖျက်ပစ်ပါမည်လား?')) return;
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
    if (!amt || amt <= 0) return alert('ငွေပမာဏ မှန်ကန်စွာ ထည့်ပါ။');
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
    if (data.length === 0) return alert('ထုတ်ယူစရာ ဒေတာမရှိပါ။');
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
    if (!window.confirm(`Rate: ${bulkRate} Ks | Profit: ${bulkMargin}% ဖြင့် Base USD ရှိသော Item အားလုံး တွက်မည်လား?`)) return;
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
    alert(`✅ ပစ္စည်း ${changedCount} ခု Auto တွက်ချက်ပြီးပါပြီ။ 'Save Prices' ကို ဆက်နှိပ်ပါ။`);
  };

  const importAllFzrItems = async () => {
    setIsImportingAllFzr(true);
    setPriceSyncNotice('');
    setPriceSyncDebug('');
    try {
      const res = await fetch('/api?action=all_offers', { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'FazerCards offers ဆွဲယူ၍ မရပါ');
      const liveOffers: any[] = data.offers || [];
      if (liveOffers.length === 0) throw new Error('FazerCards API မှ Offer list မရရှိပါ');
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
      setPriceSyncNotice(`✅ Category ${importedCategories.size} ခုနှင့် Item ${importedCount} ခုလုံး Save လုပ်ပြီးပါပြီ!`);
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
      const res = await fetch('/api?action=all_offers', { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'FazerCards offers ဆွဲယူ၍ မရပါ');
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
        setPriceSyncDebug(`⚠️ Matched 0 items. Categories=${data.categoriesCount ?? 0}, Offers=${liveOffers.length}`);
        return;
      }
      setGamePrices(updatedPrices);
      setLiveSyncedKeys(nextLiveMap);
      await adminMutation({ action: 'save_prices', items: buildDedupedItemsPayload(updatedPrices) });
      setPriceSyncNotice(`✅ Live Item ${matchedCount} ခု၏ ယနေ့ USD ဈေးအမှန်များ Save လုပ်ပြီးပါပြီ!`);
    } catch (err: any) {
      setPriceSyncDebug('❌ Sync Error: ' + err.message);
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
    if (!annTitle || !annMessage) return alert('ခေါင်းစဉ်နှင့် စာသား ထည့်ပါ။');
    setIsSendingAnn(true);
    try {
      await adminMutation({ action: 'send_announcement', title: annTitle, message: annMessage, type: annType });
      alert('✅ ကြေငြာချက် ပေးပို့ပြီးပါပြီ!');
      setAnnTitle('');
      setAnnMessage('');
    } catch (err: any) {
      alert('Error: ' + err.message);
    } finally {
      setIsSendingAnn(false);
    }
  };

  const handleSaveJcplayPricesToWebsite = async () => {
    const rate = Number(jcRateMmk);
    const margin = Number(jcProfitPct) || 0;
    if (!rate || rate < 1000) {
      return alert('Rate ကို မှန်ကန်စွာ ထည့်ပေးပါ (ဥပမာ 4500)');
    }
    if (jcSelectedProduct !== 'smileonecode' || jcProducts.length === 0) {
      return alert('smileonecode Package စာရင်း အရင်တင်ထားပေးပါ။');
    }
    setJcSavingToSite(true);
    setJcStatusMsg('');
    try {
      const mappedItems = jcProducts.map((p: any) => {
        const costUsd = Number(p.price || 0);
        const sellMmk = Math.ceil((costUsd * rate * (1 + margin / 100)) / 100) * 100;
        return {
          id: `smileCoin__${String(p.id)}`,
          offer_id: String(p.id),
          name: `${p.spu} Smile Coin Code`,
          price: sellMmk,
          bonus: 'Instant Auto Code',
          base_usd: costUsd,
        };
      });
      const updatedPrices = { ...gamePrices, smileCoin: mappedItems };
      setGamePrices(updatedPrices);
      await adminMutation({
        action: 'save_prices',
        items: buildDedupedItemsPayload(updatedPrices),
      });
      setJcStatusMsg(
        `✅ Smile Coin ဈေး ${mappedItems.length} ခုကို Website ပေါ်သို့ တိုက်ရိုက်ပြောင်းသိမ်းပြီးပါပြီ! (Rate: ${rate} Ks, Margin: ${margin}%)`
      );
    } catch (err: any) {
      setJcStatusMsg('❌ Save Error: ' + err.message);
    } finally {
      setJcSavingToSite(false);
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
      const rateNum = Number(jcRateMmk) || 4500;
      const profitNum = Number(jcProfitPct) || 0;
      const sellMmk = Math.ceil((Number(chosen.price || 0) * rateNum * (1 + profitNum / 100)) / 100) * 100;
      const res = await fetch('/api/admin/jcplay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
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

      if (res.status === 202 || data?.pending) {
        const pendingReqId = String(data?.requestId || data?.orderId || '');
        if (pendingReqId) {
          setJcLastOrderId(pendingReqId);
          setJcQueryOrderId(pendingReqId);
        }
        setJcStatusMsg(`⏳ Order Processing ဖြစ်နေပါသည် (ReqID: ${pendingReqId}) — ညာဘက် Query ခလုတ်နှိပ်ပြီး ခဏအကြာ ပြန်စစ်ပါ။`);
        return;
      }

      if (!res.ok || !data.ok) {
        setJcStatusMsg('❌ ' + (data.error || 'Order မအောင်မြင်ပါ'));
        return;
      }

      setJcIssuedCodes(data.codes || []);
      const reqId = String(data.requestId || data.orderId || data.raw?.data?.order_id || '');
      if (reqId) {
        setJcLastOrderId(reqId);
        setJcQueryOrderId(reqId);
      }
      setJcStatusMsg('✅ JCPlay Order အောင်မြင်ပါပြီ!');
      fetchJcplayData(jcSelectedProduct, true);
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
      const res = await fetch('/api/admin/jcplay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ action: 'query', orderId: jcQueryOrderId.trim() }),
      });
      const data = await res.json();
      setJcQueryResult(data);
      const foundCodes: string[] = Array.isArray(data?.data?.codes) ? data.data.codes : [];
      if (foundCodes.length > 0) {
        setJcIssuedCodes(foundCodes);
        setJcStatusMsg(`✅ Order အောင်မြင်ပါပြီ! Code ${foundCodes.length} ခု ရရှိပါပြီ။`);
      } else if (data?.status === 202) {
        setJcStatusMsg('⏳ Supplier ဘက်တွင် Processing ဖြစ်နေဆဲပါ — စက္ကန့်အနည်းငယ်အကြာ ပြန်နှိပ်စစ်ပါ။');
      } else {
        setJcStatusMsg(
          data.ok ? '✅ Order Status ရရှိပါပြီ။' : '❌ ' + (data?.data?.message || data?.error || 'Query မအောင်မြင်ပါ။')
        );
      }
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
        setFzrStatusMsg('ℹ️ category_id နဲ့ offer_id ကို ကိုယ်တိုင်ရိုက်ထည့်ပြီး Order တင်နိုင်ပါတယ်။');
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
    if (!fzrCategoryId.trim() || !fzrOfferId.trim()) return alert('category_id နဲ့ offer_id ထည့်ပါ။');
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
    setFzrStatusMsg('Order စစ်ဆေးနေပါသည်...');
    try {
      const res = await fetch(`/api?action=order&orderId=${encodeURIComponent(fzrQueryOrderId.trim())}`, { credentials: 'same-origin' });
      const data = await res.json();
      setFzrQueryResult(data);
      setFzrStatusMsg(res.ok ? '✅ Order Status ရရှိပါပြီ။' : '❌ Query မအောင်မြင်ပါ။');
    } catch (err: any) {
      setFzrStatusMsg('❌ Error: ' + err.message);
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
        { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
        { id: 'orders', label: 'Transactions', icon: '⇄', badge: stats.pendingOrders > 0 ? stats.pendingOrders : undefined },
        { id: 'wallet', label: 'Wallet Topups', icon: '◫', badge: stats.pendingWallets > 0 ? stats.pendingWallets : undefined },
        { id: 'users', label: 'Users', icon: '◎', badge: usersList.length },
      ],
    },
    {
      title: 'SHOP CONTROLS',
      items: [
        { id: 'mapping', label: 'Prices & Stock', icon: '◈' },
        { id: 'store', label: 'Store & Promos', icon: '⚙', badge: storeSettings.maintenance_mode ? 'OFF' : undefined },
        { id: 'security', label: 'Security & Logs', icon: '🛡', badge: blacklist.length > 0 ? blacklist.length : undefined },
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
      <main className={`min-h-screen flex items-center justify-center font-sans ${t.loginBg}`}>
        <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl border shadow-sm ${t.surface}`}>
          <span className="w-2.5 h-2.5 rounded-full bg-[#5364F7] animate-ping" />
          <span className={`text-xs font-bold ${t.textMain}`}>Verifying secure session...</span>
        </div>
      </main>
    );
  }

  // ==================== SPLIT-CARD BLUEBERRY LOGIN PAGE ====================
  if (!isLoggedIn) {
    return (
      <main className={`min-h-screen flex items-center justify-center p-4 sm:p-6 font-sans transition-colors ${t.loginBg}`}>
        {/* Top-Right Theme Toggle */}
        <div className="fixed top-4 right-4 z-30">
          <button
            type="button"
            onClick={toggleTheme}
            className={`px-3.5 py-2 text-xs flex items-center gap-1.5 shadow-sm ${t.ghostBtn}`}
          >
            <span>{isDark ? '☀️' : '🌙'}</span>
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>

        {/* Outer Rounded Card with Soft Ambient Violet/Blue Glow */}
        <div
          className={`relative w-full max-w-[920px] rounded-[32px] p-3.5 sm:p-5 border overflow-hidden transition-colors ${
            isDark
              ? 'bg-[#121726] border-[#222B42] shadow-[0_24px_70px_rgba(0,0,0,0.55)]'
              : 'bg-white border-white/80 shadow-[0_24px_70px_rgba(79,70,229,0.14)]'
          }`}
        >
          {/* Ambient Top-Right Purple Glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#8B5CF6]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#60A5FA]/20 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* LEFT PANEL: Vibrant Blueberry Hero Card + Paing Gyi Logo */}
            <div className="md:col-span-6 rounded-[26px] bg-gradient-to-br from-[#5364F7] via-[#4F5BF5] to-[#6348E8] p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden min-h-[290px] md:min-h-[520px] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
              {/* Soft Decorative Swirls */}
              <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 w-56 h-56 rounded-full bg-[#93C5FD]/20 blur-2xl" />

              <div className="relative z-10">
                <h2 className="text-2xl sm:text-[30px] font-extrabold leading-[1.18] tracking-tight text-white">
                  Simplify
                  <br />
                  management with
                  <br />
                  our dashboard
                </h2>
                <p className="mt-3 text-xs sm:text-[13px] text-indigo-100/90 leading-relaxed max-w-xs">
                  Manage Paing Gyi Game Shop orders, wallets, slips &amp; live auto top-ups in one clean console.
                </p>
              </div>

              {/* Center/Bottom Paing Gyi Game Shop Logo Artwork */}
              <div className="relative z-10 mt-6 flex items-center justify-center">
                <div className="relative w-full max-w-[260px]">
                  <div className="rounded-3xl overflow-hidden border-2 border-white/30 shadow-[0_18px_40px_rgba(18,16,74,0.38)] bg-[#4B3CC4]">
                    <img
                      src="/painggyi-logo.jpg"
                      alt="Paing Gyi Game Shop Logo"
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL: Clean Welcome Back Login Form */}
            <form
              onSubmit={handleLogin}
              className="md:col-span-6 px-4 sm:px-8 py-6 sm:py-10 flex flex-col justify-center"
            >
              {/* Brand Header (Logo Icon + PaingGyiShop) */}
              <div className="flex items-center justify-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#5364F7]/30 shadow-sm shrink-0 bg-[#5364F7]">
                  <img
                    src="/painggyi-logo.jpg"
                    alt="Paing Gyi"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className={`text-base font-extrabold tracking-tight ${t.textBrand}`}>
                  Paing Gyi Gameshop
                </span>
              </div>

              <div className="text-center mb-6">
                <h1 className={`text-2xl sm:text-[28px] font-extrabold tracking-tight ${t.textMain}`}>
                  Welcome Back
                </h1>
                <p className={`text-xs mt-1 ${t.textSub}`}>
                  Please Login to your admin account
                </p>
              </div>

              {loginError && (
                <div className={`mb-4 p-3 rounded-xl text-xs font-semibold text-center ${t.noticeDanger}`}>
                  {loginError}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    autoComplete="username"
                    placeholder="Admin Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className={`w-full px-4 py-3.5 text-sm rounded-2xl border outline-none transition-all ${
                      isDark
                        ? 'bg-[#192035] border-[#283350] text-white placeholder-slate-400 focus:border-[#6374FF]'
                        : 'bg-[#F3F4F6] border-[#E5E7EB] text-[#111827] placeholder-[#9CA3AF] focus:bg-white focus:border-[#5364F7]'
                    }`}
                    required
                  />
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full pl-4 pr-11 py-3.5 text-sm rounded-2xl border outline-none transition-all ${
                      isDark
                        ? 'bg-[#192035] border-[#283350] text-white placeholder-slate-400 focus:border-[#6374FF]'
                        : 'bg-[#F3F4F6] border-[#E5E7EB] text-[#111827] placeholder-[#9CA3AF] focus:bg-white focus:border-[#5364F7]'
                    }`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label="Toggle password visibility"
                    className={`absolute right-3.5 top-1/2 -translate-y-1/2 text-sm ${t.textSub} hover:opacity-80`}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] px-1">
                  <span className={`font-medium ${t.textSub}`}>🔒 Protected Session</span>
                  <span className={`font-semibold ${t.textMuted}`}>Paing Gyi Console v2</span>
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className={`w-full py-3.5 text-sm rounded-2xl mt-1 ${t.brandBtn}`}
                >
                  {isLoggingIn ? 'Signing In...' : 'Login'}
                </button>
              </div>

              {/* Clean Footer Divider */}
              <div className="mt-7 flex items-center gap-3">
                <div className={`h-px flex-1 ${isDark ? 'bg-[#222B42]' : 'bg-[#EAECEF]'}`} />
                <span className={`text-[11px] font-medium ${t.textMuted}`}>Secured Admin Access</span>
                <div className={`h-px flex-1 ${isDark ? 'bg-[#222B42]' : 'bg-[#EAECEF]'}`} />
              </div>
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={`min-h-screen font-sans flex flex-col lg:flex-row h-screen overflow-hidden transition-colors selection:bg-[#5364F7]/20 ${t.pageBg}`}>
      {/* LEFT SIDEBAR */}
      <aside className={`hidden lg:flex w-64 border-r flex-col shrink-0 z-20 ${t.surface}`}>
        <div className="h-16 px-5 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#5364F7] text-white flex items-center justify-center font-black text-xs shadow-sm overflow-hidden shrink-0 ring-2 ring-[#5364F7]/25">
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
          <div className="min-w-0">
            <span className={`font-extrabold text-[15px] tracking-tight block leading-tight truncate ${t.textMain}`}>PaingGyiShop</span>
            <span className={`text-[10px] font-semibold ${t.textBrand}`}>Admin Console</span>
          </div>
        </div>

        <div className="px-4 pb-3">
          <div className="relative flex items-center">
            <span className={`absolute left-3 text-xs ${t.textMuted}`}>🔍</span>
            <input
              type="text"
              placeholder="Search menu..."
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              className={`w-full pl-8 pr-3 py-2 text-xs ${t.input}`}
            />
          </div>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-4 overflow-y-auto">
          {navSections.map((section) => {
            const items = section.items.filter((it) => (!sidebarSearch.trim() ? true : it.label.toLowerCase().includes(sidebarSearch.toLowerCase())));
            if (items.length === 0) return null;
            return (
              <div key={section.title}>
                <p className={`px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${t.textMuted}`}>{section.title}</p>
                <div className="space-y-1">
                  {items.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => switchTab(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-semibold transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-[#5364F7] to-[#635BFF] text-white shadow-[0_6px_16px_rgba(83,100,247,0.3)]'
                            : isDark
                              ? 'text-slate-300 hover:text-white hover:bg-[#192035]'
                              : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F8]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className={`text-sm ${isActive ? 'text-white' : t.textSub}`}>{item.icon}</span>
                          <span>{item.label}</span>
                        </span>
                        {item.badge !== undefined && (
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                              isActive
                                ? 'bg-white/20 text-white'
                                : item.badge === 'OFF'
                                  ? 'bg-red-500/20 text-red-400'
                                  : t.textSub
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
            <p className={`px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${t.textMuted}`}>GENERAL</p>
            <button
              onClick={handleLogout}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-semibold transition-all ${
                isDark ? 'text-slate-300 hover:text-red-400 hover:bg-red-500/10' : 'text-[#4B5563] hover:text-[#DC2626] hover:bg-[#FEF2F2]'
              }`}
            >
              <span>↪</span>
              <span>Log out</span>
            </button>
          </div>
        </nav>

        {/* Sidebar Bottom Widget */}
        <div className="p-3.5">
          <div className={`p-3.5 ${t.innerCard}`}>
            <div className="flex items-center gap-2.5 mb-2">
              <SectionIcon id="store" isDark={isDark} sizeClass="w-10 h-10" className="rounded-xl" />
              <div className="min-w-0 flex-1">
                <div className={`flex items-center justify-between text-xs font-bold ${t.textMain}`}>
                  <span>Store</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] ${
                      storeSettings.maintenance_mode
                        ? isDark
                          ? 'bg-red-500/20 text-red-300'
                          : 'bg-[#FEE2E2] text-[#DC2626]'
                        : isDark
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-[#ECFDF5] text-[#059669]'
                    }`}
                  >
                    {storeSettings.maintenance_mode ? 'Paused' : 'Live'}
                  </span>
                </div>
                <p className={`text-[10px] mt-0.5 truncate ${t.textSub}`}>1$ = {bulkRate.toLocaleString()} Ks • {bulkMargin}%</p>
              </div>
            </div>
            <button onClick={() => switchTab('store')} className={`w-full py-1.5 text-[11px] ${t.brandBtn}`}>
              Quick Controls
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN SHELL */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className={`h-16 px-4 lg:px-7 border-b flex items-center justify-between gap-3 shrink-0 ${t.surface}`}>
          <div className="flex items-center gap-2.5 text-xs min-w-0">
            <button
              onClick={() => switchTab('dashboard')}
              className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${t.ghostBtn}`}
            >
              ←
            </button>
            <div className="flex items-center gap-2 truncate">
              <img
                src="/painggyi-logo.jpg"
                alt="Logo"
                className="w-6 h-6 rounded-lg object-cover lg:hidden shrink-0"
              />
              <span className={`font-medium hidden sm:inline ${t.textMuted}`}>PaingGyiShop</span>
              <span className={`hidden sm:inline ${t.textMuted}`}>›</span>
              <span className={`font-bold truncate ${t.textMain}`}>{tabBreadcrumbs[activeTab]}</span>
            </div>
            {storeSettings.maintenance_mode && (
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${t.noticeDanger}`}>
                ⚠️ Maintenance ON
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              title="Toggle Light / Dark Mode"
              className={`px-3 py-2 text-xs flex items-center gap-1.5 ${t.ghostBtn}`}
            >
              <span>{isDark ? '☀️' : '🌙'}</span>
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>

            <div className={`hidden sm:flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border ${isDark ? 'bg-[#192035] border-[#283350]' : 'bg-[#F7F8FC] border-[#EAECEF]'}`}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold uppercase bg-[#5364F7] text-white">
                {loggedInUser.slice(0, 2)}
              </div>
              <span className={`text-xs font-semibold ${t.textMain}`}>{loggedInUser}</span>
            </div>

            <button onClick={refreshEverything} className={`px-3.5 py-2 text-xs flex items-center gap-1.5 ${t.brandBtn}`}>
              <span>↻</span>
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              onClick={handleLogout}
              className={`lg:hidden px-2.5 py-2 rounded-xl border text-xs font-bold ${t.noticeDanger}`}
            >
              Exit
            </button>
          </div>
        </header>

        {/* Mobile Nav */}
        <div className={`lg:hidden px-4 py-2.5 border-b flex gap-1.5 overflow-x-auto no-scrollbar shrink-0 ${t.surface}`}>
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
                activeTab === tab.id
                  ? 'bg-[#5364F7] text-white'
                  : isDark
                    ? 'bg-[#192035] text-slate-300'
                    : 'bg-[#F3F4F8] text-[#4B5563]'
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
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <SectionIcon id="overview" isDark={isDark} sizeClass="w-11 h-11 sm:w-12 sm:h-12" />
                  <div>
                    <h1 className={`text-xl lg:text-2xl font-extrabold tracking-tight ${t.textMain}`}>Overview &amp; Net Profit</h1>
                    <p className={`text-xs mt-0.5 ${t.textSub}`}>Live revenue, cost-adjusted net profit &amp; store performance</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setChartMode(chartMode === 'monthly' ? 'daily' : 'monthly')} className={`px-3.5 py-2 text-xs ${t.ghostBtn}`}>
                    {chartMode === 'monthly' ? 'This Year ▾' : 'Last 7 Days ▾'}
                  </button>
                  <button onClick={refreshEverything} className={`px-3.5 py-2 text-xs ${t.ghostBtn}`}>
                    ↻ Sync Data
                  </button>
                </div>
              </div>

              {/* TOP 3 KPI CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* KPI 1 */}
                <div className={`rounded-2xl overflow-hidden border border-[#4656E8] shadow-[0_10px_28px_rgba(83,100,247,0.22)] flex flex-col ${isDark ? 'bg-[#121726]' : 'bg-white'}`}>
                  <div className="p-5 bg-gradient-to-br from-[#5364F7] via-[#4F46E5] to-[#3730A3] text-white flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <SectionIcon id="net_profit" isDark={isDark} sizeClass="w-11 h-11" />
                        <div>
                          <p className="text-sm font-bold text-white">Net Profit (All-Time)</p>
                          <p className="text-[11px] text-indigo-100/85">Revenue: {stats.totalSales.toLocaleString()} Ks</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-white text-[#4F46E5] text-[10px] font-extrabold shrink-0">{stats.avgMarginPct}% margin</span>
                    </div>
                    <div className="mt-5 flex items-baseline gap-2.5 flex-wrap">
                      <p className="text-2xl lg:text-[28px] font-extrabold tracking-tight text-white">
                        {formatSignedMmk(stats.totalProfit)} <span className="text-sm font-semibold text-indigo-100">Ks</span>
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => switchTab('orders')}
                    className={`px-5 py-3 flex items-center justify-between text-xs font-semibold transition-colors ${
                      isDark ? 'bg-[#121726] hover:bg-[#192035] text-slate-200' : 'bg-white hover:bg-[#F9FAFB] text-[#374151]'
                    }`}
                  >
                    <span>See profit breakdown</span>
                    <span>→</span>
                  </button>
                </div>

                {/* KPI 2 */}
                <div className={`${t.card} overflow-hidden flex flex-col`}>
                  <div className="p-5 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <SectionIcon id="month_profit" isDark={isDark} sizeClass="w-11 h-11" />
                        <div>
                          <p className={`text-sm font-bold ${t.textMain}`}>This Month Profit</p>
                          <p className={`text-[11px] ${t.textSub}`}>Sales: {stats.monthSales.toLocaleString()} Ks</p>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${isDark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-[#ECFDF5] text-[#059669]'}`}>{stats.doneOrdersCount} done</span>
                    </div>
                    <div className="mt-5 flex items-baseline gap-2 flex-wrap">
                      <p className={`text-2xl lg:text-[28px] font-extrabold tracking-tight ${stats.monthProfit < 0 ? 'text-red-500' : t.textAccent}`}>
                        {formatSignedMmk(stats.monthProfit)} <span className={`text-sm font-semibold ${t.textSub}`}>Ks</span>
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => switchTab('orders')}
                    className={`px-5 py-3 border-t flex items-center justify-between text-xs font-semibold ${t.softDivider} ${t.tableRowHover} ${t.textMain}`}
                  >
                    <span>Today Profit: {formatSignedMmk(stats.todayProfit)} Ks</span>
                    <span>→</span>
                  </button>
                </div>

                {/* KPI 3 */}
                <div className={`${t.card} overflow-hidden flex flex-col`}>
                  <div className="p-5 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <SectionIcon id="wallet_deposits" isDark={isDark} sizeClass="w-11 h-11" />
                        <div>
                          <p className={`text-sm font-bold ${t.textMain}`}>Wallet Deposits</p>
                          <p className={`text-[11px] ${t.textSub}`}>Top Profit: {stats.topGame}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${isDark ? 'bg-[#192035] text-slate-300' : 'bg-[#F3F4F8] text-[#374151]'}`}>{usersList.length} users</span>
                    </div>
                    <div className="mt-5 flex items-baseline gap-2 flex-wrap">
                      <p className={`text-2xl lg:text-[28px] font-extrabold tracking-tight ${t.textMain}`}>
                        {stats.totalWalletAmount.toLocaleString()} <span className={`text-sm font-semibold ${t.textSub}`}>Ks</span>
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => switchTab('wallet')}
                    className={`px-5 py-3 border-t flex items-center justify-between text-xs font-semibold ${t.softDivider} ${t.tableRowHover} ${t.textMain}`}
                  >
                    <span>Manage wallet topups</span>
                    <span>→</span>
                  </button>
                </div>
              </div>

              {/* MIDDLE ROW: WALLETS + CASH FLOW */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className={`lg:col-span-5 p-5 ${t.card}`}>
                  <div className="flex items-start justify-between mb-4 gap-2">
                    <div className="flex items-center gap-2.5">
                      <SectionIcon id="wallets_apis" isDark={isDark} sizeClass="w-10 h-10" className="rounded-xl" />
                      <div>
                        <h2 className={`text-base font-bold ${t.textMain}`}>My Wallets &amp; APIs</h2>
                        <p className={`text-[11px] mt-0.5 ${t.textSub}`}>Today 1 USD = {bulkRate.toLocaleString()} MMK</p>
                      </div>
                    </div>
                    <button onClick={() => switchTab('mapping')} className={`px-3 py-1.5 rounded-full text-[11px] shrink-0 ${t.ghostBtn}`}>
                      + Sync
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div onClick={() => switchTab('fzr')} className={`${t.innerCard} p-3.5 cursor-pointer hover:border-[#5364F7]/50`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-500/15 text-indigo-500 flex items-center justify-center text-[10px]">⚡</span>
                        <span className={`text-xs font-bold ${t.textSub}`}>FZR USD</span>
                      </div>
                      <p className={`text-lg font-extrabold ${t.textMain}`}>{fzrBalanceUsd !== null ? `$${fzrBalanceUsd.toFixed(2)}` : '---'}</p>
                      <p className="text-[10px] font-bold text-emerald-500 mt-1.5">Active</p>
                    </div>

                    <div onClick={() => switchTab('jcplay')} className={`${t.innerCard} p-3.5 cursor-pointer hover:border-[#5364F7]/50`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-5 h-5 rounded-full bg-blue-500/15 text-blue-500 flex items-center justify-center text-[10px]">🎟</span>
                        <span className={`text-xs font-bold ${t.textSub}`}>JCPlay</span>
                      </div>
                      <p className={`text-lg font-extrabold ${t.textMain}`}>{jcBalanceUsd !== null ? `$${jcBalanceUsd.toFixed(2)}` : '---'}</p>
                      <p className="text-[10px] font-bold text-emerald-500 mt-1.5">Active</p>
                    </div>

                    <div onClick={() => switchTab('orders')} className={`${t.innerCard} p-3.5 cursor-pointer hover:border-[#5364F7]/50`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-5 h-5 rounded-full bg-amber-500/15 text-amber-500 flex items-center justify-center text-[10px]">₭</span>
                        <span className={`text-xs font-bold ${t.textSub}`}>Today Sales</span>
                      </div>
                      <p className={`text-lg font-extrabold truncate ${t.textMain}`}>{stats.todaySales.toLocaleString()}</p>
                      <p className="text-[10px] font-bold text-emerald-500 mt-1.5">{formatSignedMmk(stats.todayProfit)} profit</p>
                    </div>

                    <div onClick={() => { setOrderStatusFilter('pending'); switchTab('orders'); }} className={`${t.innerCard} p-3.5 cursor-pointer hover:border-[#5364F7]/50`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-5 h-5 rounded-full bg-red-500/15 text-red-500 flex items-center justify-center text-[10px]">⏳</span>
                        <span className={`text-xs font-bold ${t.textSub}`}>Pending</span>
                      </div>
                      <p className={`text-lg font-extrabold ${t.textMain}`}>{stats.pendingOrders} <span className={`text-xs font-medium ${t.textSub}`}>orders</span></p>
                      <p className={`text-[10px] font-bold mt-1.5 ${stats.pendingOrders > 0 ? 'text-amber-500' : 'text-emerald-500'}`}>
                        {stats.pendingOrders > 0 ? 'Action Needed' : 'All Clear'}
                      </p>
                    </div>
                  </div>

                  {stats.topProfitGames.length > 0 && (
                    <div className={`mt-4 pt-4 border-t space-y-2 ${t.softDivider}`}>
                      <p className={`text-[11px] font-bold uppercase ${t.textSub}`}>Top Profitable Games</p>
                      {stats.topProfitGames.map((g) => (
                        <div key={g.name} className="flex items-center justify-between text-xs">
                          <span className={`font-semibold truncate ${t.textMain}`}>{g.name} ({g.count})</span>
                          <span className={`font-bold ${g.profit < 0 ? 'text-red-500' : t.textAccent}`}>{formatSignedMmk(g.profit)} Ks</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Cash Flow + Profit Bar Chart */}
                <div className={`lg:col-span-7 p-5 flex flex-col justify-between ${t.card}`}>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <SectionIcon id="cash_flow" isDark={isDark} sizeClass="w-11 h-11" />
                      <div>
                        <p className={`text-xs font-semibold ${t.textSub}`}>Cash Flow &amp; Profit</p>
                        <h2 className={`text-2xl lg:text-[28px] font-extrabold tracking-tight mt-0.5 ${t.textMain}`}>
                          {cashFlowBars.reduce((s, b) => s + b.total, 0).toLocaleString()} <span className={`text-sm font-semibold ${t.textSub}`}>Ks</span>
                        </h2>
                        <p className={`text-xs font-bold mt-0.5 ${t.textAccent}`}>
                          Est. Net Profit: {formatSignedMmk(cashFlowBars.reduce((s, b) => s + b.profit, 0))} Ks
                        </p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1 p-1 rounded-full border shrink-0 ${isDark ? 'bg-[#192035] border-[#283350]' : 'bg-[#F3F4F8] border-[#EAECEF]'}`}>
                      <button onClick={() => { setChartMode('daily'); setHoveredBarIdx(null); }} className={`px-3 py-1 rounded-full text-[11px] font-bold ${chartMode === 'daily' ? 'bg-[#5364F7] text-white' : t.textSub}`}>
                        Daily
                      </button>
                      <button onClick={() => { setChartMode('monthly'); setHoveredBarIdx(null); }} className={`px-3 py-1 rounded-full text-[11px] font-bold ${chartMode === 'monthly' ? 'bg-[#5364F7] text-white' : t.textSub}`}>
                        Monthly
                      </button>
                    </div>
                  </div>

                  <div className="relative pt-12 pb-2 flex items-end gap-3 h-56">
                    <div className={`hidden sm:flex flex-col justify-between h-full text-[10px] font-medium pr-2 pb-6 select-none ${t.textMuted}`}>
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
                              <div className="absolute -top-11 left-1/2 -translate-x-1/2 z-20 bg-[#181A1F] border border-indigo-500/40 text-white rounded-xl px-3 py-2 shadow-lg whitespace-nowrap pointer-events-none">
                                <p className="text-[9px] text-slate-400 font-medium">{bar.fullLabel}</p>
                                <div className="flex justify-between gap-3 text-[11px] font-bold mt-0.5">
                                  <span className="text-slate-300">Sales</span>
                                  <span>{bar.total.toLocaleString()} Ks</span>
                                </div>
                                <div className="flex justify-between gap-3 text-[10px] text-emerald-400 font-bold">
                                  <span>Profit</span>
                                  <span>{formatSignedMmk(bar.profit)} Ks</span>
                                </div>
                              </div>
                            )}
                            <div className="w-full flex-1 flex items-end justify-center pb-2">
                              <div
                                style={{ height: `${pct}%` }}
                                className={`w-full max-w-[48px] rounded-t-xl transition-all duration-300 relative ${
                                  isHighlighted
                                    ? isDark
                                      ? 'bg-gradient-to-b from-[#6C7BFF] via-[#5364F7] to-[#1E2452]'
                                      : 'bg-gradient-to-b from-[#5364F7] via-[#7A87FF] to-[#E0E4FF]'
                                    : isDark
                                      ? 'bg-gradient-to-b from-[#252E4A] to-[#151B2E] group-hover:from-[#3B4978]'
                                      : 'bg-gradient-to-b from-[#E5E8F5] to-[#F4F5FA] group-hover:from-[#CBD2F6]'
                                }`}
                              >
                                {isHighlighted && <span className="w-3 h-3 rounded-full bg-[#5364F7] border-2 border-white shadow-md absolute -top-1.5 left-1/2 -translate-x-1/2" />}
                              </div>
                            </div>
                            <span className={`text-[11px] font-semibold ${isHighlighted ? `${t.textMain} font-bold` : t.textMuted}`}>{bar.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* RECENT ACTIVITIES */}
              <div className={`${t.card} overflow-hidden`}>
                <div className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b ${t.softDivider}`}>
                  <div className="flex items-center gap-2.5">
                    <SectionIcon id="recent_activities" isDark={isDark} sizeClass="w-9 h-9" className="rounded-xl" />
                    <h2 className={`text-base font-bold ${t.textMain}`}>Recent Activities</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="text" placeholder="🔍 Search order, ID, game..." value={dashActivitySearch} onChange={(e) => setDashActivitySearch(e.target.value)} className={`px-3 py-2 text-xs sm:w-60 ${t.input}`} />
                    <button onClick={() => switchTab('orders')} className={`px-3.5 py-2 text-xs shrink-0 ${t.ghostBtn}`}>View All →</button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className={`text-[11px] font-semibold border-b ${t.tableHead}`}>
                        <th className="py-3 px-5">Activity</th>
                        <th className="py-3 px-4">Account</th>
                        <th className="py-3 px-4">Price &amp; Profit</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y text-xs ${t.divideY}`}>
                      {dashRecentActivities.map((order) => {
                        const st = getStatusMeta(order.status, isDark);
                        const econ = computeOrderEconomics(order);
                        return (
                          <tr key={order.id} className={t.tableRowHover}>
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <img src={getGameLogo(order.game_name)} alt={order.game_name} className={`w-8 h-8 rounded-lg object-cover border ${t.divider}`} />
                                <div>
                                  <p className={`font-bold ${t.textMain}`}>{order.item_name}</p>
                                  <p className={`text-[11px] ${t.textSub}`}>{order.game_name}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-[11px]">
                              <p className={t.textMain}>{order.player_id}</p>
                              {order.zone_id && <p className={`text-[10px] truncate max-w-[140px] ${t.textBrand}`}>{order.zone_id}</p>}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <p className={`font-bold ${t.textMain}`}>{Number(order.price).toLocaleString()} Ks</p>
                              <p className={`text-[10px] font-bold ${econ.profit < 0 ? 'text-red-500' : t.textAccent}`}>
                                {formatSignedMmk(econ.profit)} Ks {econ.exact ? '' : '(est)'}
                              </p>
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
                                  className={`px-2.5 py-1 text-[11px] ${t.ghostBtn}`}
                                >
                                  🔍 Slip
                                </button>
                              )}
                              {order.status === 'pending' && (
                                <button onClick={() => markAsDone(order.id)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${t.noticeOk}`}>
                                  ✓ Done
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
            <div className={`max-w-[1280px] mx-auto overflow-hidden ${t.card}`}>
              <div className={`p-5 border-b flex flex-col xl:flex-row gap-3 justify-between xl:items-center ${t.divider}`}>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {['all', 'pending', 'approved', 'done', 'success', 'refunded'].map((st) => (
                    <button
                      key={st}
                      onClick={() => { setOrderStatusFilter(st); setOrderPage(1); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border ${
                        orderStatusFilter === st
                          ? 'bg-[#5364F7] border-[#5364F7] text-white'
                          : isDark
                            ? 'bg-[#192035] border-[#283350] text-slate-300'
                            : 'bg-white border-[#E5E7EB] text-[#4B5563]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input type="text" placeholder="Search Email, Game, Player ID..." value={orderSearch} onChange={(e) => { setOrderSearch(e.target.value); setOrderPage(1); }} className={`px-3.5 py-2 text-xs sm:w-64 ${t.input}`} />
                  <button onClick={() => downloadCSV(filteredOrders, 'orders_export.csv')} className={`px-3.5 py-2 text-xs shrink-0 ${t.ghostBtn}`}>⬇ Export CSV</button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className={`text-[11px] font-semibold border-b ${t.tableHead}`}>
                      <th className="py-3 px-5">Product / Item</th>
                      <th className="py-3 px-4">Customer &amp; ID</th>
                      <th className="py-3 px-4">Price / Profit</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y text-xs ${t.divideY}`}>
                    {paginatedOrders.map((order) => {
                      const st = getStatusMeta(order.status, isDark);
                      const econ = computeOrderEconomics(order);
                      const isBanned = bannedSet.has(String(order.user_email || '').toLowerCase()) || bannedSet.has(String(order.player_id || '').toLowerCase());
                      return (
                        <tr key={order.id} className={t.tableRowHover}>
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-3">
                              <img src={getGameLogo(order.game_name)} alt={order.game_name} className={`w-9 h-9 rounded-xl object-cover border ${t.divider}`} />
                              <div>
                                <p className={`font-bold ${t.textMain}`}>{order.item_name}</p>
                                <p className={`text-[11px] ${t.textSub}`}>#{order.id} • {order.game_name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1.5">
                              <p className={`font-semibold ${t.textMain}`}>{order.user_email || 'Guest'}</p>
                              {isBanned && <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-extrabold">BANNED</span>}
                            </div>
                            <p className={`font-mono text-[11px] ${t.textSub}`}>ID: {order.player_id}{order.zone_id ? ` | ${order.zone_id}` : ''}</p>
                            <p className={`text-[10px] ${t.textMuted}`}>{order.created_at ? new Date(order.created_at).toLocaleString() : ''}</p>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <p className={`font-extrabold ${t.textMain}`}>{Number(order.price).toLocaleString()} Ks</p>
                            <p className={`text-[10px] font-bold ${econ.profit < 0 ? 'text-red-500' : t.textAccent}`}>
                              {formatSignedMmk(econ.profit)} Ks ({order.payment_method})
                            </p>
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
                                className={`px-2.5 py-1.5 text-xs ${t.ghostBtn}`}
                              >
                                🔍 Check Slip
                              </button>
                            )}
                            {order.status === 'pending' && (
                              <>
                                <button onClick={() => approveOrderForBot(order)} className="px-2.5 py-1.5 rounded-lg bg-[#5364F7] text-white text-xs font-semibold">🤖 Auto</button>
                                <button onClick={() => markAsDone(order.id)} className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${t.noticeOk}`}>✓</button>
                              </>
                            )}
                            {order.status !== 'refunded' && (
                              <button onClick={() => refundOrder(order)} title="Refund" className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${t.noticeWarn}`}>🔙</button>
                            )}
                            <button onClick={() => deleteOrder(order.id)} title="Delete" className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${t.noticeDanger}`}>🗑️</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {totalOrderPages > 1 && (
                <div className={`p-4 border-t flex items-center justify-center gap-3 ${t.softDivider}`}>
                  <button onClick={() => setOrderPage((p) => Math.max(1, p - 1))} disabled={orderPage === 1} className={`px-3.5 py-1.5 text-xs ${t.ghostBtn}`}>Prev</button>
                  <span className={`text-xs font-semibold ${t.textSub}`}>Page {orderPage} of {totalOrderPages}</span>
                  <button onClick={() => setOrderPage((p) => Math.min(totalOrderPages, p + 1))} disabled={orderPage === totalOrderPages} className={`px-3.5 py-1.5 text-xs ${t.ghostBtn}`}>Next</button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 3. WALLET TOPUPS ==================== */}
          {activeTab === 'wallet' && (
            <div className={`max-w-[1280px] mx-auto overflow-hidden ${t.card}`}>
              <div className={`p-5 border-b flex flex-col md:flex-row gap-3 justify-between md:items-center ${t.divider}`}>
                <div className="flex items-center gap-1.5">
                  {['all', 'pending', 'done'].map((st) => (
                    <button
                      key={st}
                      onClick={() => { setWalletStatusFilter(st); setWalletPage(1); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border ${
                        walletStatusFilter === st
                          ? 'bg-[#5364F7] border-[#5364F7] text-white'
                          : isDark
                            ? 'bg-[#192035] border-[#283350] text-slate-300'
                            : 'bg-white border-[#E5E7EB] text-[#4B5563]'
                      }`}
                    >
                      {st === 'done' ? 'Approved' : st}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input type="text" placeholder="Search Email..." value={walletSearch} onChange={(e) => { setWalletSearch(e.target.value); setWalletPage(1); }} className={`px-3.5 py-2 text-xs sm:w-64 ${t.input}`} />
                  <button onClick={() => downloadCSV(filteredWalletTopups, 'wallet_export.csv')} className={`px-3.5 py-2 text-xs ${t.ghostBtn}`}>⬇ CSV</button>
                </div>
              </div>
              <div className={`divide-y ${t.divideY}`}>
                {paginatedWallet.map((topup) => {
                  const st = getStatusMeta(topup.status, isDark);
                  return (
                    <div key={topup.id} className={`p-4 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${t.tableRowHover}`}>
                      <div>
                        <h4 className={`font-bold text-sm ${t.textMain}`}>{topup.email}</h4>
                        <p className={`text-[11px] ${t.textSub}`}>{new Date(topup.created_at).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className={`font-extrabold text-sm ${t.textAccent}`}>+{Number(topup.amount).toLocaleString()} Ks</span>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${st.pill}`}>{st.label}</span>
                        {topup.slip_url && (
                          <button
                            onClick={() => openSlipChecker(topup.slip_url, { walletId: String(topup.id), expectedAmount: Number(topup.amount) })}
                            className={`px-2.5 py-1.5 text-xs ${t.ghostBtn}`}
                          >
                            🔍 Check Slip
                          </button>
                        )}
                        {topup.status === 'pending' && (
                          <button onClick={() => approveWalletTopup(topup.id, topup.email, topup.amount)} className={`px-3 py-1.5 text-xs ${t.emeraldBtn}`}>✓ Approve</button>
                        )}
                        <button onClick={() => deleteWalletTopup(topup.id)} className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${t.noticeDanger}`}>🗑️</button>
                      </div>
                    </div>
                  );
                })}
              </div>
              {totalWalletPages > 1 && (
                <div className={`p-4 border-t flex items-center justify-center gap-3 ${t.softDivider}`}>
                  <button onClick={() => setWalletPage((p) => Math.max(1, p - 1))} disabled={walletPage === 1} className={`px-3.5 py-1.5 text-xs ${t.ghostBtn}`}>Prev</button>
                  <span className={`text-xs font-semibold ${t.textSub}`}>Page {walletPage} of {totalWalletPages}</span>
                  <button onClick={() => setWalletPage((p) => Math.min(totalWalletPages, p + 1))} disabled={walletPage === totalWalletPages} className={`px-3.5 py-1.5 text-xs ${t.ghostBtn}`}>Next</button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 4. USERS + QUICK BAN ==================== */}
          {activeTab === 'users' && (
            <div className={`max-w-[1280px] mx-auto p-5 ${t.card}`}>
              <div className="flex flex-col sm:flex-row gap-3 mb-5 justify-between sm:items-center">
                <div>
                  <h2 className={`text-base font-bold ${t.textMain}`}>Registered Users</h2>
                  <p className={`text-xs ${t.textSub}`}>Total {filteredUsers.length} accounts • Banned: {blacklist.length}</p>
                </div>
                <input type="text" placeholder="Search User Email..." value={userSearch} onChange={(e) => { setUserSearch(e.target.value); setUserPage(1); }} className={`px-3.5 py-2 text-xs sm:w-72 ${t.input}`} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {paginatedUsers.map((user, index) => {
                  const isBanned = bannedSet.has(String(user.email || '').toLowerCase());
                  return (
                    <div key={user.email || index} className={`p-4 flex items-center justify-between gap-2 ${t.innerCard} ${isBanned ? 'border-red-500/50' : ''}`}>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className={`font-bold text-xs truncate ${t.textMain}`}>{user.email}</p>
                          {isBanned && <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-bold">BAN</span>}
                        </div>
                        <p className={`font-extrabold text-base mt-1 ${t.textAccent}`}>{Number(user.balance).toLocaleString()} <span className={`text-[11px] font-medium ${t.textSub}`}>Ks</span></p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button onClick={() => { setAdjustUser({ email: user.email, balance: Number(user.balance || 0) }); setAdjustAmount(''); }} className={`px-2.5 py-1.5 text-xs ${t.darkBtn}`}>±</button>
                        {isBanned ? (
                          <button onClick={() => handleRemoveBan(undefined, user.email)} className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold ${t.noticeOk}`}>Unban</button>
                        ) : (
                          <button onClick={() => handleAddBan(undefined, user.email, 'email')} className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold ${t.noticeDanger}`}>Ban</button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {totalUserPages > 1 && (
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button onClick={() => setUserPage((p) => Math.max(1, p - 1))} disabled={userPage === 1} className={`px-3.5 py-1.5 text-xs ${t.ghostBtn}`}>Prev</button>
                  <span className={`text-xs font-semibold ${t.textSub}`}>Page {userPage} of {totalUserPages}</span>
                  <button onClick={() => setUserPage((p) => Math.min(totalUserPages, p + 1))} disabled={userPage === totalUserPages} className={`px-3.5 py-1.5 text-xs ${t.ghostBtn}`}>Next</button>
                </div>
              )}
            </div>
          )}

          {/* ==================== 5. PRICES & STOCK TOGGLE ==================== */}
          {activeTab === 'mapping' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className={`p-5 ${t.card}`}>
                <div className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b ${t.divider}`}>
                  <div>
                    <h2 className={`text-base font-bold ${t.textMain}`}>Price Management, FZR Sync &amp; Stock Control</h2>
                    <p className={`text-xs mt-0.5 ${t.textSub}`}>Item တစ်ခုချင်းစီ ဈေးနှုန်းပြင်ခြင်းနှင့် In Stock / Out of Stock ပိတ်/ဖွင့်နိုင်ပါသည်</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={importAllFzrItems} disabled={isImportingAllFzr || isSyncingFzrPrices} className={`px-4 py-2.5 text-xs ${t.brandBtn}`}>{isImportingAllFzr ? 'Importing...' : '📥 Import All FZR'}</button>
                    <button onClick={syncLiveFzrPricesNow} disabled={isSyncingFzrPrices || isImportingAllFzr} className={`px-4 py-2.5 text-xs ${t.ghostBtn}`}>{isSyncingFzrPrices ? 'Syncing...' : '🔄 Sync Live'}</button>
                    <button onClick={handleSavePrices} disabled={isSaving} className={`px-5 py-2.5 text-xs ${t.darkBtn}`}>{isSaving ? 'Saving...' : '💾 Save Prices'}</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5 items-end">
                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1.5 ${t.textSub}`}>Exchange Rate (MMK / USD)</label>
                    <input type="number" value={bulkRate} onChange={(e) => setBulkRate(Number(e.target.value))} className={`w-full px-3.5 py-2.5 text-sm font-bold ${t.input}`} />
                  </div>
                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1.5 ${t.textSub}`}>Profit Margin (%)</label>
                    <input type="number" value={bulkMargin} onChange={(e) => setBulkMargin(Number(e.target.value))} className={`w-full px-3.5 py-2.5 text-sm font-bold ${t.input}`} />
                  </div>
                  <button onClick={applyBulkPricing} className={`py-2.5 px-5 text-xs ${t.ghostBtn}`}>✨ Auto Calculate All</button>
                </div>

                {priceSyncNotice && <div className={`mt-4 p-3 rounded-xl text-xs font-semibold ${t.noticeOk}`}>{priceSyncNotice}</div>}
                {priceSyncDebug && <div className={`mt-4 p-3 rounded-xl text-xs font-mono break-all ${t.noticeWarn}`}>{priceSyncDebug}</div>}
                {saveSuccess && <div className={`mt-4 p-3 rounded-xl text-xs font-bold ${t.noticeOk}`}>✅ Saved successfully!</div>}
              </div>

              <div className={`p-5 space-y-4 ${t.card}`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: `All (${Object.keys(gamePrices).length})` },
                      { id: 'game', label: '🎮 Games' },
                      { id: 'voucher', label: '💳 Vouchers' },
                      { id: 'vpn', label: '🛡️ VPN' },
                    ].map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setPriceGroupFilter(pill.id as any)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                          priceGroupFilter === pill.id
                            ? 'bg-[#5364F7] border-[#5364F7] text-white'
                            : isDark
                              ? 'bg-[#192035] border-[#283350] text-slate-300'
                              : 'bg-white border-[#E5E7EB] text-[#4B5563]'
                        }`}
                      >
                        {pill.label}
                      </button>
                    ))}
                  </div>
                  <input type="text" placeholder="🔍 Search Game or Item..." value={priceCategorySearch} onChange={(e) => setPriceCategorySearch(e.target.value)} className={`px-3.5 py-2 text-xs w-full lg:w-72 ${t.input}`} />
                </div>

                <div className="space-y-2.5">
                  {filteredPriceEntries.map(([categoryKey, items]) => {
                    const catAliases = CATEGORY_ALIASES[categoryKey] || [categoryKey.toLowerCase()];
                    const categoryFzrOffers = fzrAllOffersCache.filter((o) => catAliases.includes(String(o.category_id).toLowerCase()));
                    const currentGroup = getGroupForCategory(categoryKey);
                    const isOpen = expandedCategory === categoryKey;
                    const oosSet = new Set(storeSettings.out_of_stock_ids || []);

                    return (
                      <div key={categoryKey} className={`border rounded-xl overflow-hidden ${t.surface}`}>
                        <div className={`w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-4 ${isDark ? 'bg-[#161D30]' : 'bg-[#FAFBFD]'}`}>
                          <button type="button" onClick={() => setExpandedCategory(isOpen ? null : categoryKey)} className="text-left flex-1">
                            <h3 className={`font-bold text-sm ${t.textMain}`}>{categoryNames[categoryKey] || formatCategoryDisplayName(categoryKey)}</h3>
                            <p className={`text-[11px] font-mono ${t.textSub}`}>{categoryKey}</p>
                          </button>
                          <div className="flex items-center gap-2.5">
                            <select value={currentGroup} onChange={(e) => setCategoryGroups((prev) => ({ ...prev, [categoryKey]: e.target.value as CategoryGroup }))} className={`px-2.5 py-1.5 text-[11px] font-semibold ${t.input}`}>
                              <option value="game">🎮 Topup Games</option>
                              <option value="voucher">💳 Gift Card &amp; Voucher</option>
                              <option value="vpn">🛡️ VPN &amp; Apps</option>
                            </select>
                            <button type="button" onClick={() => setExpandedCategory(isOpen ? null : categoryKey)} className={`text-xs px-3 py-1.5 ${t.ghostBtn}`}>
                              {items.length} items {isOpen ? '▲' : '▼'}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className={`p-4 border-t ${t.divider}`}>
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                              {(items as any[]).map((item) => {
                                const itemKey = `${categoryKey}::${item.id}`;
                                const isLive = !!liveSyncedKeys[itemKey] || item.bonus === 'FZR Auto';
                                const isOos = oosSet.has(item.id);
                                return (
                                  <div key={item.id} className={`p-3.5 ${t.innerCard} ${isOos ? 'opacity-70 border-red-500/40' : ''}`}>
                                    <div className="flex items-center justify-between gap-2 mb-2.5">
                                      <h4 className={`font-bold text-xs truncate ${t.textMain}`}>{item.name}</h4>
                                      <div className="flex items-center gap-1 shrink-0">
                                        <button
                                          type="button"
                                          onClick={() => toggleItemOutOfStock(item.id)}
                                          className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${isOos ? t.noticeDanger : t.noticeOk}`}
                                        >
                                          {isOos ? 'OUT OF STOCK' : 'IN STOCK'}
                                        </button>
                                        {isLive && <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${t.noticeOk}`}>FZR</span>}
                                      </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                      <div>
                                        <span className={`text-[10px] block mb-1 ${t.textSub}`}>Base USD</span>
                                        <input type="text" placeholder="USD" value={item.base_usd || ''} onChange={(e) => handlePriceChange(categoryKey, item.id, e.target.value, 'base_usd')} className={`w-full py-1.5 px-2.5 text-xs font-semibold ${t.input}`} />
                                      </div>
                                      <div>
                                        <span className={`text-[10px] block mb-1 ${t.textSub}`}>Sell MMK</span>
                                        <input type="text" value={item.price || ''} onChange={(e) => handlePriceChange(categoryKey, item.id, e.target.value, 'price')} className={`w-full py-1.5 px-2.5 text-xs font-extrabold ${t.textAccent} ${t.input}`} />
                                      </div>
                                    </div>
                                    {categoryFzrOffers.length > 0 && (
                                      <select value={manualFzrOfferLinks[itemKey] || ''} onChange={(e) => handleLinkFzrOfferToItem(categoryKey, item.id, e.target.value)} className={`mt-2 w-full py-1.5 px-2.5 text-[11px] ${t.input}`}>
                                        <option value="">{isLive ? '✓ Auto-matched FZR Offer' : 'Link FZR Offer...'}</option>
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

          {/* ==================== 6. STOREFRONT CONTROLS & PROMO CODES ==================== */}
          {activeTab === 'store' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              {settingsMsg && <div className={`p-3.5 rounded-xl text-xs font-bold ${t.noticeOk}`}>{settingsMsg}</div>}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className={`p-5 space-y-5 ${t.card}`}>
                  <div className={`flex items-center justify-between pb-4 border-b ${t.softDivider}`}>
                    <div>
                      <h2 className={`text-base font-bold ${t.textMain}`}>🛠️ Maintenance Mode</h2>
                      <p className={`text-xs ${t.textSub}`}>Website Checkout ကို ခေတ္တပိတ်ထားရန်</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStoreSettings((s) => ({ ...s, maintenance_mode: !s.maintenance_mode }))}
                      className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                        storeSettings.maintenance_mode ? 'bg-[#DC2626] border-[#DC2626] text-white' : t.noticeOk
                      }`}
                    >
                      {storeSettings.maintenance_mode ? 'ON (Shop Paused)' : 'OFF (Shop Live)'}
                    </button>
                  </div>

                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1.5 ${t.textSub}`}>Maintenance Notice Message</label>
                    <textarea
                      rows={2}
                      value={storeSettings.maintenance_message}
                      onChange={(e) => setStoreSettings((s) => ({ ...s, maintenance_message: e.target.value }))}
                      className={`w-full px-3.5 py-2.5 text-xs ${t.input}`}
                    />
                  </div>

                  <div className={`pt-2 border-t space-y-3 ${t.softDivider}`}>
                    <h3 className={`text-sm font-bold ${t.textMain}`}>💳 KPay &amp; WavePay Accounts</h3>
                    <div className={`p-3.5 space-y-2.5 ${t.innerCard}`}>
                      <p className="text-xs font-bold text-blue-500">KBZPay Account</p>
                      <div className="grid grid-cols-2 gap-2">
                        <input type="text" placeholder="Account Name" value={storeSettings.kpay_name} onChange={(e) => setStoreSettings((s) => ({ ...s, kpay_name: e.target.value }))} className={`px-3 py-2 text-xs ${t.input}`} />
                        <input type="text" placeholder="09xxxxxxxxx" value={storeSettings.kpay_phone} onChange={(e) => setStoreSettings((s) => ({ ...s, kpay_phone: e.target.value }))} className={`px-3 py-2 text-xs ${t.input}`} />
                      </div>
                      <input type="text" placeholder="KPay QR Image URL (optional)" value={storeSettings.kpay_qr} onChange={(e) => setStoreSettings((s) => ({ ...s, kpay_qr: e.target.value }))} className={`w-full px-3 py-2 text-xs ${t.input}`} />
                    </div>

                    <div className={`p-3.5 space-y-2.5 ${t.innerCard}`}>
                      <p className="text-xs font-bold text-amber-500">WavePay Account</p>
                      <div className="grid grid-cols-2 gap-2">
                        <input type="text" placeholder="Account Name" value={storeSettings.wave_name} onChange={(e) => setStoreSettings((s) => ({ ...s, wave_name: e.target.value }))} className={`px-3 py-2 text-xs ${t.input}`} />
                        <input type="text" placeholder="09xxxxxxxxx" value={storeSettings.wave_phone} onChange={(e) => setStoreSettings((s) => ({ ...s, wave_phone: e.target.value }))} className={`px-3 py-2 text-xs ${t.input}`} />
                      </div>
                      <input type="text" placeholder="WavePay QR Image URL (optional)" value={storeSettings.wave_qr} onChange={(e) => setStoreSettings((s) => ({ ...s, wave_qr: e.target.value }))} className={`w-full px-3 py-2 text-xs ${t.input}`} />
                    </div>
                  </div>

                  <button onClick={() => saveStoreSettings()} disabled={savingSettings} className={`w-full py-3 text-xs ${t.brandBtn}`}>
                    {savingSettings ? 'Saving...' : '💾 Save Storefront Controls'}
                  </button>
                </div>

                {/* Promo Codes Manager */}
                <div className={`p-5 space-y-4 ${t.card}`}>
                  <div>
                    <h2 className={`text-base font-bold ${t.textMain}`}>🎟️ Promo / Discount Codes</h2>
                    <p className={`text-xs ${t.textSub}`}>Promotion ကုဒ်အသစ် ထုတ်ပေးခြင်းနှင့် ဖွင့်/ပိတ် ထိန်းချုပ်ခြင်း</p>
                  </div>

                  <form onSubmit={handleCreatePromo} className={`p-4 space-y-3 ${t.innerCard}`}>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className={`block text-[10px] font-bold uppercase mb-1 ${t.textSub}`}>Code</label>
                        <input type="text" placeholder="PAINGGYI500" value={newPromoCode} onChange={(e) => setNewPromoCode(e.target.value.toUpperCase())} className={`w-full px-3 py-2 text-xs font-bold uppercase ${t.input}`} required />
                      </div>
                      <div>
                        <label className={`block text-[10px] font-bold uppercase mb-1 ${t.textSub}`}>Type</label>
                        <select value={newPromoType} onChange={(e) => setNewPromoType(e.target.value as any)} className={`w-full px-3 py-2 text-xs font-semibold ${t.input}`}>
                          <option value="flat">Flat (MMK)</option>
                          <option value="percent">Percent (%)</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className={`block text-[10px] font-bold uppercase mb-1 ${t.textSub}`}>Discount</label>
                        <input type="number" value={newPromoVal} onChange={(e) => setNewPromoVal(e.target.value)} className={`w-full px-3 py-2 text-xs font-bold ${t.input}`} required />
                      </div>
                      <div>
                        <label className={`block text-[10px] font-bold uppercase mb-1 ${t.textSub}`}>Min Order (Ks)</label>
                        <input type="number" value={newPromoMin} onChange={(e) => setNewPromoMin(e.target.value)} className={`w-full px-3 py-2 text-xs font-bold ${t.input}`} />
                      </div>
                      <div>
                        <label className={`block text-[10px] font-bold uppercase mb-1 ${t.textSub}`}>Max Uses</label>
                        <input type="number" value={newPromoMax} onChange={(e) => setNewPromoMax(e.target.value)} className={`w-full px-3 py-2 text-xs font-bold ${t.input}`} />
                      </div>
                    </div>
                    <button type="submit" className={`w-full py-2.5 text-xs ${t.darkBtn}`}>+ Create Promo Code</button>
                  </form>

                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {promoCodes.length === 0 ? (
                      <p className={`text-xs text-center py-6 ${t.textMuted}`}>Promo Code မရှိသေးပါ</p>
                    ) : (
                      promoCodes.map((p) => (
                        <div key={p.id} className={`p-3.5 flex items-center justify-between gap-2 ${t.innerCard}`}>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`font-mono font-extrabold text-xs ${t.textMain}`}>{p.code}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${t.noticeOk}`}>
                                -{p.discount_type === 'percent' ? `${p.discount_value}%` : `${Number(p.discount_value).toLocaleString()} Ks`}
                              </span>
                            </div>
                            <p className={`text-[10px] mt-0.5 ${t.textSub}`}>
                              Min: {Number(p.min_order_mmk || 0).toLocaleString()} Ks • Used: {p.used_count || 0}/{p.max_uses}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={async () => {
                                await adminMutation({ action: 'promo_toggle', id: p.id, is_active: !p.is_active });
                                fetchStore();
                              }}
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${p.is_active ? t.noticeOk : t.ghostBtn}`}
                            >
                              {p.is_active ? 'Active' : 'Paused'}
                            </button>
                            <button
                              onClick={async () => {
                                if (!window.confirm(`Delete ${p.code}?`)) return;
                                await adminMutation({ action: 'promo_delete', id: p.id });
                                fetchStore();
                              }}
                              className={`px-2 py-1 rounded-lg text-[10px] font-bold ${t.noticeDanger}`}
                            >
                              🗑️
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

          {/* ==================== 7. SECURITY AUDIT LOG, BLACKLIST & VERIFIED SLIPS ==================== */}
          {activeTab === 'security' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className={`p-5 space-y-4 ${t.card}`}>
                  <div>
                    <h2 className={`text-base font-bold ${t.textMain}`}>🚫 User &amp; Player ID Blacklist</h2>
                    <p className={`text-xs ${t.textSub}`}>Spam / Fake Order တင်သူ Email သို့မဟုတ် Game ID များ ပိတ်ထားရန်</p>
                  </div>
                  <form onSubmit={(e) => handleAddBan(e)} className={`p-4 space-y-2.5 ${t.innerCard}`}>
                    <div className="flex gap-2">
                      <select value={banType} onChange={(e) => setBanType(e.target.value as any)} className={`px-3 py-2 text-xs font-semibold ${t.input}`}>
                        <option value="email">Email</option>
                        <option value="player_id">Player ID</option>
                      </select>
                      <input type="text" placeholder="spam@example.com or ID" value={banInput} onChange={(e) => setBanInput(e.target.value)} className={`flex-1 px-3 py-2 text-xs ${t.input}`} required />
                    </div>
                    <div className="flex gap-2">
                      <input type="text" placeholder="Reason (e.g. Fake slip / Probe bot)" value={banReason} onChange={(e) => setBanReason(e.target.value)} className={`flex-1 px-3 py-2 text-xs ${t.input}`} />
                      <button type="submit" className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold">Ban</button>
                    </div>
                  </form>

                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {blacklist.length === 0 ? (
                      <p className={`text-xs text-center py-6 ${t.textMuted}`}>Blacklist ထဲ လူမရှိသေးပါ</p>
                    ) : (
                      blacklist.map((b) => (
                        <div key={b.id} className={`p-3 rounded-xl flex items-center justify-between gap-2 ${t.noticeDanger}`}>
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate">{b.identifier}</p>
                            <p className="text-[10px] opacity-80">{b.type} • {b.reason}</p>
                          </div>
                          <button onClick={() => handleRemoveBan(b.id, b.identifier)} className={`px-2.5 py-1 text-[11px] shrink-0 ${t.ghostBtn}`}>
                            Unban
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className={`p-5 space-y-4 ${t.card}`}>
                  <div>
                    <h2 className={`text-base font-bold ${t.textMain}`}>🧾 Verified Slip Ref Registry ({verifiedSlips.length})</h2>
                    <p className={`text-xs ${t.textSub}`}>စစ်ဆေးပြီးသား KPay/WavePay Ref ID များ (ပြန်တင်လျှင် Duplicate ပြမည်)</p>
                  </div>
                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {verifiedSlips.length === 0 ? (
                      <p className={`text-xs text-center py-8 ${t.textMuted}`}>Orders / Wallet မှ 🔍 Check Slip နှိပ်ပြီး မှတ်တမ်းတင်နိုင်ပါသည်</p>
                    ) : (
                      verifiedSlips.map((s) => (
                        <div key={s.id} className={`p-3 flex items-center justify-between gap-2 ${t.innerCard}`}>
                          <div className="min-w-0">
                            <p className={`font-mono text-xs font-extrabold ${t.textMain}`}>{s.ref_id}</p>
                            <p className={`text-[10px] ${t.textSub}`}>
                              {s.provider} • {Number(s.amount || 0).toLocaleString()} Ks • {new Date(s.created_at).toLocaleString()}
                            </p>
                          </div>
                          <button
                            onClick={async () => {
                              if (!window.confirm(`Remove Ref ${s.ref_id}?`)) return;
                              await adminMutation({ action: 'delete_slip_ref', id: s.id });
                              fetchSecurity();
                            }}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${t.noticeDanger}`}
                          >
                            🗑️
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className={`${t.card} overflow-hidden`}>
                <div className={`p-5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${t.divider}`}>
                  <div>
                    <h2 className={`text-base font-bold ${t.textMain}`}>🛡️ Security Audit Logs</h2>
                    <p className={`text-xs ${t.textSub}`}>Admin Login မှတ်တမ်း၊ IP လိပ်စာနှင့် Wallet/Order ပြင်ဆင်မှုအားလုံး</p>
                  </div>
                  <input type="text" placeholder="Search action, IP, email..." value={auditSearch} onChange={(e) => setAuditSearch(e.target.value)} className={`px-3.5 py-2 text-xs sm:w-64 ${t.input}`} />
                </div>
                <div className="overflow-x-auto max-h-96">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className={`sticky top-0 text-[11px] font-semibold border-b ${t.tableHead}`}>
                      <tr>
                        <th className="py-3 px-4">Time</th>
                        <th className="py-3 px-4">Action</th>
                        <th className="py-3 px-4">Admin / Target</th>
                        <th className="py-3 px-4">Details</th>
                        <th className="py-3 px-4">IP Address</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${t.divideY}`}>
                      {filteredAuditLogs.length === 0 ? (
                        <tr><td colSpan={5} className={`py-8 text-center ${t.textMuted}`}>No audit logs yet.</td></tr>
                      ) : (
                        filteredAuditLogs.map((log) => {
                          const isDanger = String(log.action || '').includes('FAIL') || String(log.action || '').includes('LOCK') || String(log.action || '').includes('BAN') || String(log.action || '').includes('DELETE');
                          return (
                            <tr key={log.id} className={t.tableRowHover}>
                              <td className={`py-2.5 px-4 whitespace-nowrap text-[11px] ${t.textSub}`}>{new Date(log.created_at).toLocaleString()}</td>
                              <td className="py-2.5 px-4 whitespace-nowrap">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${isDanger ? t.noticeDanger : t.noticeOk}`}>
                                  {log.action}
                                </span>
                              </td>
                              <td className="py-2.5 px-4">
                                <span className={`font-bold ${t.textMain}`}>{log.admin_user}</span>
                                {log.target && <span className={t.textSub}> → {log.target}</span>}
                              </td>
                              <td className={`py-2.5 px-4 ${t.textMain}`}>{log.details}</td>
                              <td className={`py-2.5 px-4 font-mono text-[11px] ${t.textSub}`}>{log.ip_address || '-'}</td>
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

          {/* ==================== 8. CALCULATOR ==================== */}
          {activeTab === 'calculator' && (
            <div className={`p-6 max-w-3xl mx-auto ${t.card}`}>
              <h2 className={`text-base font-bold mb-5 ${t.textMain}`}>Profit &amp; Margin Calculator</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`space-y-4 p-5 ${t.innerCard}`}>
                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1.5 ${t.textSub}`}>Exchange Rate (Ks)</label>
                    <input type="number" value={calcRate} onChange={(e) => setCalcRate(Number(e.target.value))} className={`w-full px-3.5 py-2.5 text-base font-bold ${t.input}`} />
                  </div>
                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1.5 ${t.textSub}`}>Base Cost in USD ($)</label>
                    <input type="number" placeholder="0.00" value={calcUsd} onChange={(e) => setCalcUsd(e.target.value)} className={`w-full px-3.5 py-2.5 text-base font-bold ${t.input}`} />
                  </div>
                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1.5 ${t.textSub}`}>Selling Price in MMK (Ks)</label>
                    <input type="number" placeholder="0" value={calcSell} onChange={(e) => setCalcSell(e.target.value)} className={`w-full px-3.5 py-2.5 text-base font-bold ${t.input}`} />
                  </div>
                </div>
                <div className="flex flex-col gap-4 justify-center">
                  {(() => {
                    const costMmk = Number(calcUsd) * calcRate;
                    const profit = Number(calcSell) - costMmk;
                    const pct = costMmk > 0 ? ((profit / costMmk) * 100).toFixed(1) : '0.0';
                    return (
                      <>
                        <div className={`p-5 ${t.innerCard}`}>
                          <p className={`text-[11px] font-bold uppercase ${t.textSub}`}>Base Cost (အရင်း)</p>
                          <p className={`text-2xl font-extrabold mt-1 ${t.textMain}`}>{costMmk > 0 ? costMmk.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} Ks</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#5364F7] to-[#3730A3] text-white shadow-md">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] font-bold text-indigo-100 uppercase">Net Profit (အမြတ်ငွေ)</p>
                            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-white text-[#4F46E5]">{pct}%</span>
                          </div>
                          <p className="text-3xl font-extrabold mt-1.5">{formatSignedMmk(profit)} Ks</p>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 9. ANNOUNCEMENTS ==================== */}
          {activeTab === 'announcements' && (
            <div className={`p-6 max-w-2xl mx-auto ${t.card}`}>
              <h2 className={`text-base font-bold mb-5 ${t.textMain}`}>Send Broadcast Announcement</h2>
              <form onSubmit={handleSendAnnouncement} className="space-y-4">
                <input type="text" value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} placeholder="Message Title" className={`w-full px-4 py-2.5 text-sm font-semibold ${t.input}`} required />
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setAnnType('promo')} className={`py-2.5 rounded-xl border text-xs font-bold ${annType === 'promo' ? t.noticeWarn : t.ghostBtn}`}>🎁 Promotion</button>
                  <button type="button" onClick={() => setAnnType('system')} className={`py-2.5 rounded-xl border text-xs font-bold ${annType === 'system' ? t.noticeOk : t.ghostBtn}`}>ℹ️ System Update</button>
                </div>
                <textarea value={annMessage} onChange={(e) => setAnnMessage(e.target.value)} placeholder="Detailed Message..." rows={5} className={`w-full px-4 py-3 text-sm ${t.input}`} required />
                <button type="submit" disabled={isSendingAnn} className={`w-full py-3 text-sm ${t.brandBtn}`}>{isSendingAnn ? 'Sending...' : '📢 Send Broadcast Now'}</button>
              </form>
            </div>
          )}

          {/* ==================== 10. JCPLAY AUTO ==================== */}
          {activeTab === 'jcplay' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#5364F7] to-[#3730A3] text-white shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-indigo-100">JCPlay Balance (USD)</p>
                  <p className="text-3xl font-extrabold mt-1.5">{jcBalanceUsd !== null ? `$${jcBalanceUsd.toFixed(3)}` : '---'}</p>
                </div>
                <div className={`p-5 ${t.card}`}>
                  <label className={`block text-[11px] font-bold uppercase mb-1.5 ${t.textSub}`}>Rate (MMK / USD)</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="4500"
                    value={jcRateMmk}
                    onChange={(e) => setJcRateMmk(e.target.value.replace(/[^0-9]/g, ''))}
                    className={`w-full px-3.5 py-2 text-sm font-bold ${t.input}`}
                  />
                </div>
                <div className={`p-5 ${t.card}`}>
                  <label className={`block text-[11px] font-bold uppercase mb-1.5 ${t.textSub}`}>Profit Margin (%)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="3"
                    value={jcProfitPct}
                    onChange={(e) => setJcProfitPct(e.target.value.replace(/[^0-9.]/g, ''))}
                    className={`w-full px-3.5 py-2 text-sm font-bold ${t.input}`}
                  />
                </div>
              </div>
              {jcStatusMsg && <div className={`p-3.5 rounded-xl text-xs font-semibold ${t.noticeOk}`}>{jcStatusMsg}</div>}
              <div className={`p-5 space-y-4 ${t.card}`}>
                <div className="flex flex-col sm:flex-row gap-3">
                  <select value={jcSelectedProduct} onChange={(e) => { setJcSelectedProduct(e.target.value); fetchJcplayData(e.target.value, false); }} className={`flex-1 px-3.5 py-2.5 text-xs font-semibold ${t.input}`}>
                    <option value="smileonecode">smileonecode (Smile One Code BR)</option>
                    <option value="smilecodeph">smilecodeph (Smile One Code PH)</option>
                    <option value="smilecoderu">smilecoderu (Smile One Code RU)</option>
                    <option value="smilecoinbr">smilecoinbr (Smile Coin BR)</option>
                    <option value="smilecoinph">smilecoinph (Smile Coin PH)</option>
                    <option value="smilecoinru">smilecoinru (Smile Coin RU)</option>
                    <option value="hokbr">hokbr (Honor of Kings BR)</option>
                    <option value="pubgmobileph">pubgmobileph (PUBG Mobile PH)</option>
                  </select>
                  <button type="button" onClick={() => fetchJcplayData(jcSelectedProduct, true)} disabled={jcLoadingPrices} className={`px-4 py-2.5 text-xs ${t.ghostBtn}`}>{jcLoadingPrices ? 'Loading...' : '🔄 Refresh Live'}</button>
                  {jcSelectedProduct === 'smileonecode' && (
                    <button type="button" onClick={handleSaveJcplayPricesToWebsite} disabled={jcSavingToSite || jcProducts.length === 0} className={`px-4 py-2.5 text-xs ${t.brandBtn}`}>
                      {jcSavingToSite ? 'Saving...' : '💾 Save to Website'}
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {jcProducts.map((p: any) => {
                    const rateNum = Number(jcRateMmk) || 0;
                    const profitNum = Number(jcProfitPct) || 0;
                    const costUsd = Number(p.price || 0);
                    const sellMmk = Math.ceil((costUsd * rateNum * (1 + profitNum / 100)) / 100) * 100;
                    const profitMmk = sellMmk - Math.ceil(costUsd * rateNum);
                    const selected = String(p.id) === String(jcSelectedPkgId);
                    return (
                      <div
                        key={p.id}
                        onClick={() => setJcSelectedPkgId(String(p.id))}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                          selected
                            ? isDark
                              ? 'bg-[#5364F7]/20 border-[#6374FF]'
                              : 'bg-[#EEF0FF] border-[#5364F7]'
                            : t.innerCard
                        }`}
                      >
                        <div className={`flex justify-between text-xs font-bold ${t.textMain}`}>
                          <span>{p.spu}</span>
                          <span className={`font-mono ${t.textBrand}`}>${costUsd.toFixed(3)}</span>
                        </div>
                        <div className={`mt-2 pt-2 border-t flex justify-between text-[11px] ${t.softDivider}`}>
                          <span className={t.textSub}>Sell: <strong className={t.textMain}>{sellMmk.toLocaleString()} Ks</strong></span>
                          <span className={`font-bold ${t.textAccent}`}>{formatSignedMmk(profitMmk)} Ks</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <form onSubmit={handleJcplayDirectOrder} className={`p-5 space-y-4 ${t.card}`}>
                  <h3 className={`text-sm font-bold ${t.textMain}`}>🎟️ Direct Code Generator</h3>
                  <select value={jcSelectedPkgId} onChange={(e) => setJcSelectedPkgId(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs font-semibold ${t.input}`}>
                    {jcProducts.map((p: any) => <option key={p.id} value={String(p.id)}>{p.spu} (${Number(p.price || 0).toFixed(3)})</option>)}
                  </select>
                  <input type="text" value={jcAccountInfo} onChange={(e) => setJcAccountInfo(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs font-semibold ${t.input}`} />
                  <button type="submit" disabled={jcOrdering || !jcSelectedPkgId} className={`w-full py-3 text-xs ${t.brandBtn}`}>{jcOrdering ? 'Buying...' : 'Buy Now & Get Code'}</button>
                  {jcIssuedCodes.length > 0 && (
                    <div className={`p-4 rounded-xl space-y-2 ${t.noticeOk}`}>
                      {jcIssuedCodes.map((code, i) => <div key={i} className={`p-2 rounded-lg font-mono text-xs font-extrabold select-all break-all ${t.preBox}`}>{code}</div>)}
                      <button type="button" onClick={() => { navigator.clipboard.writeText(jcIssuedCodes.join('\n')); setJcCopied(true); setTimeout(() => setJcCopied(false), 2000); }} className={`px-3 py-1.5 text-xs ${t.emeraldBtn}`}>
                        {jcCopied ? 'Copied ✓' : 'Copy Code'}
                      </button>
                      {jcLastOrderId && <p className="text-[10px] font-mono opacity-80">ID: {jcLastOrderId}</p>}
                    </div>
                  )}
                </form>
                <div className={`p-5 space-y-4 ${t.card}`}>
                  <h3 className={`text-sm font-bold ${t.textMain}`}>🔍 Query JCPlay Order</h3>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Order ID" value={jcQueryOrderId} onChange={(e) => setJcQueryOrderId(e.target.value)} className={`flex-1 px-3.5 py-2.5 text-xs ${t.input}`} />
                    <button type="button" onClick={handleJcplayQueryOrder} className={`px-4 py-2.5 text-xs ${t.darkBtn}`}>Query</button>
                  </div>
                  {jcQueryResult && <pre className={`p-3 rounded-xl text-[11px] font-mono overflow-x-auto max-h-60 ${t.preBox}`}>{JSON.stringify(jcQueryResult, null, 2)}</pre>}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 11. FAZERCARDS AUTO ==================== */}
          {activeTab === 'fzr' && (
            <div className="max-w-[1280px] mx-auto space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#5364F7] to-[#3730A3] text-white shadow-sm">
                  <p className="text-[11px] font-bold uppercase text-indigo-100">FazerCards Balance (USD)</p>
                  <p className="text-3xl font-extrabold mt-1.5">{fzrBalanceUsd !== null ? `$${fzrBalanceUsd.toFixed(3)}` : '---'}</p>
                </div>
                <div className={`p-5 flex items-center justify-between gap-4 ${t.card}`}>
                  <div>
                    <p className={`text-sm font-bold ${t.textMain}`}>FazerCards Live API</p>
                    <p className={`text-xs mt-1 ${t.textSub}`}>{fzrBalanceUsd !== null ? 'Connected.' : 'Click Refresh to sync.'}</p>
                  </div>
                  <button onClick={fetchFzrCatalog} disabled={fzrLoadingCatalog} className={`px-4 py-2.5 text-xs ${t.ghostBtn}`}>{fzrLoadingCatalog ? 'Loading...' : '🔄 Refresh'}</button>
                </div>
              </div>
              {fzrStatusMsg && <div className={`p-3.5 rounded-xl text-xs font-semibold ${t.noticeOk}`}>{fzrStatusMsg}</div>}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <form onSubmit={handleFzrAutoOrder} className={`p-5 space-y-4 ${t.card}`}>
                  <h3 className={`text-sm font-bold ${t.textMain}`}>⚡ Direct Admin Top-up Order</h3>
                  {fzrCategories.length > 0 ? (
                    <select value={fzrCategoryId} onChange={(e) => { setFzrCategoryId(e.target.value); fetchFzrOffers(e.target.value); }} className={`w-full px-3.5 py-2.5 text-xs font-semibold ${t.input}`}>
                      {fzrCategories.map((c: any, idx: number) => <option key={idx} value={String(c.category_id || c.id)}>{c.name || c.title || c.id}</option>)}
                    </select>
                  ) : (
                    <input type="text" placeholder="category_id" value={fzrCategoryId} onChange={(e) => setFzrCategoryId(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs ${t.input}`} />
                  )}
                  {fzrOffers.length > 0 ? (
                    <select value={fzrOfferId} onChange={(e) => setFzrOfferId(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs font-semibold ${t.input}`}>
                      {fzrOffers.map((o: any, idx: number) => <option key={idx} value={String(o.offer_id || o.id)}>{o.name || o.title || o.id}</option>)}
                    </select>
                  ) : (
                    <input type="text" placeholder="offer_id" value={fzrOfferId} onChange={(e) => setFzrOfferId(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs ${t.input}`} />
                  )}
                  <div className="grid grid-cols-3 gap-2">
                    <input type="text" placeholder="Player ID" value={fzrField1} onChange={(e) => setFzrField1(e.target.value)} className={`px-3 py-2 text-xs ${t.input}`} />
                    <input type="text" placeholder="Zone ID" value={fzrField2} onChange={(e) => setFzrField2(e.target.value)} className={`px-3 py-2 text-xs ${t.input}`} />
                    <input type="text" placeholder="Extra" value={fzrField3} onChange={(e) => setFzrField3(e.target.value)} className={`px-3 py-2 text-xs ${t.input}`} />
                  </div>
                  <button type="submit" disabled={fzrOrdering} className={`w-full py-3 text-xs ${t.brandBtn}`}>{fzrOrdering ? 'Submitting...' : 'Submit Auto Top-up Order'}</button>
                  {fzrOrderResult && <pre className={`p-3 rounded-xl text-[11px] font-mono overflow-x-auto max-h-56 ${t.preBox}`}>{JSON.stringify(fzrOrderResult, null, 2)}</pre>}
                </form>
                <div className={`p-5 space-y-4 ${t.card}`}>
                  <h3 className={`text-sm font-bold ${t.textMain}`}>🔍 Query FazerCards Order</h3>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Order ID" value={fzrQueryOrderId} onChange={(e) => setFzrQueryOrderId(e.target.value)} className={`flex-1 px-3.5 py-2.5 text-xs ${t.input}`} />
                    <button type="button" onClick={handleFzrQueryOrder} className={`px-4 py-2.5 text-xs ${t.darkBtn}`}>Query</button>
                  </div>
                  {fzrQueryResult && <pre className={`p-3 rounded-xl text-[11px] font-mono overflow-x-auto max-h-60 ${t.preBox}`}>{JSON.stringify(fzrQueryResult, null, 2)}</pre>}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==================== SLIP LIGHTBOX + AI DUPLICATE CHECKER ==================== */}
      {slipModal && (
        <div onClick={() => setSlipModal(null)} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className={`max-w-3xl w-full border rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 shadow-2xl max-h-[90vh] overflow-y-auto ${t.surface}`}>
            <div className="flex flex-col gap-2">
              <img src={slipModal.url} alt="Payment Slip" className={`w-full max-h-[60vh] object-contain rounded-xl border ${t.innerCard}`} />
              <a href={slipModal.url} target="_blank" rel="noopener noreferrer" className={`py-2 text-center text-xs ${t.ghostBtn}`}>
                Open Original ↗
              </a>
            </div>

            <div className="flex flex-col justify-between space-y-3">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className={`text-sm font-extrabold ${t.textMain}`}>🔍 Slip Duplicate Checker</h3>
                  <button onClick={() => setSlipModal(null)} className={`text-xs font-bold ${t.textSub}`}>✕</button>
                </div>

                {slipModal.expectedAmount ? (
                  <p className={`text-xs ${t.textSub}`}>
                    Expected Amount: <strong className={t.textMain}>{slipModal.expectedAmount.toLocaleString()} Ks</strong>
                  </p>
                ) : null}

                <button onClick={() => runSlipCheck(false)} disabled={slipCheckLoading} className={`w-full py-2.5 text-xs ${t.brandBtn}`}>
                  {slipCheckLoading ? 'Scanning Receipt...' : '🤖 AI Auto-Scan Slip & Check Duplicate'}
                </button>

                {slipCheckResult?.duplicate && (
                  <div className={`p-3.5 rounded-xl border-2 border-red-600 space-y-1 ${t.noticeDanger}`}>
                    <p className="text-xs font-black">🚨 DUPLICATE SLIP DETECTED!</p>
                    <p className="text-[11px]">
                      Ref ID <strong className="font-mono">{slipCheckResult.existingSlip?.ref_id}</strong> ကို{' '}
                      {new Date(slipCheckResult.existingSlip?.created_at).toLocaleString()} မှာ အသုံးပြုပြီးသား ဖြစ်နေပါသည်။
                    </p>
                  </div>
                )}

                {slipCheckResult && !slipCheckResult.duplicate && slipCheckResult.ok && (
                  <div className={`p-3 rounded-xl text-xs space-y-1 ${t.noticeOk}`}>
                    <p className="font-bold">✅ No Duplicate Found</p>
                    {slipCheckResult.message && <p className="text-[11px]">{slipCheckResult.message}</p>}
                    {slipCheckResult.extracted?.amount > 0 && (
                      <p className="text-[11px]">
                        AI Read: <strong>{slipCheckResult.extracted.provider}</strong> •{' '}
                        <strong>{Number(slipCheckResult.extracted.amount).toLocaleString()} Ks</strong>
                      </p>
                    )}
                    {slipCheckResult.extracted?.sender && <p className="text-[11px]">Sender: {slipCheckResult.extracted.sender}</p>}
                  </div>
                )}

                {slipCheckResult?.error && (
                  <div className={`p-3 rounded-xl text-xs ${t.noticeWarn}`}>{slipCheckResult.error}</div>
                )}

                <div className={`p-3.5 space-y-2.5 ${t.innerCard}`}>
                  <p className={`text-[11px] font-bold uppercase ${t.textSub}`}>Transaction Ref ID (Manual / AI)</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ref ID (e.g. 0100349281)"
                      value={manualSlipRef}
                      onChange={(e) => setManualSlipRef(e.target.value.toUpperCase())}
                      className={`flex-1 px-3 py-2 text-xs font-mono font-bold ${t.input}`}
                    />
                    <button type="button" onClick={() => runSlipCheck(true)} disabled={slipCheckLoading} className={`px-3 py-2 text-xs ${t.ghostBtn}`}>
                      Check
                    </button>
                  </div>
                  <select value={manualSlipProvider} onChange={(e) => setManualSlipProvider(e.target.value)} className={`w-full px-3 py-2 text-xs font-semibold ${t.input}`}>
                    <option value="KBZPay">KBZPay</option>
                    <option value="WavePay">WavePay</option>
                    <option value="AYA Pay">AYA Pay</option>
                  </select>
                  <button type="button" onClick={saveVerifiedSlipRef} className={`w-full py-2 text-xs ${t.darkBtn}`}>
                    💾 Mark Ref ID as Used (Prevent Reuse)
                  </button>
                  {slipSaveMsg && <p className={`text-[11px] font-bold ${t.textAccent}`}>{slipSaveMsg}</p>}
                </div>
              </div>

              <button onClick={() => setSlipModal(null)} className={`w-full py-2.5 text-xs ${t.ghostBtn}`}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== WALLET ADJUST MODAL ==================== */}
      {adjustUser && (
        <div onClick={() => setAdjustUser(null)} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className={`max-w-sm w-full border rounded-2xl p-5 space-y-4 shadow-2xl ${t.surface}`}>
            <div>
              <h3 className={`text-sm font-extrabold ${t.textMain}`}>Adjust User Wallet</h3>
              <p className={`text-xs truncate mt-0.5 ${t.textSub}`}>{adjustUser.email}</p>
              <p className={`text-sm font-extrabold mt-1 ${t.textAccent}`}>Current: {adjustUser.balance.toLocaleString()} Ks</p>
            </div>
            <input type="number" placeholder="Amount (Ks)" value={adjustAmount} onChange={(e) => setAdjustAmount(e.target.value)} className={`w-full px-3.5 py-2.5 text-sm font-bold ${t.input}`} />
            <div className="grid grid-cols-2 gap-2.5">
              <button disabled={isAdjustingWallet} onClick={() => handleManualWalletAdjust('add')} className={`py-2.5 text-xs ${t.emeraldBtn}`}>+ Add Balance</button>
              <button disabled={isAdjustingWallet} onClick={() => handleManualWalletAdjust('sub')} className="py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold">- Deduct</button>
            </div>
            <button onClick={() => setAdjustUser(null)} className={`w-full py-2 text-xs ${t.ghostBtn}`}>Cancel</button>
          </div>
        </div>
      )}
    </main>
  );
}