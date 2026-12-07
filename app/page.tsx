'use client';

import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { savePricesToDb } from './actions/supabase';

const supabaseUrl = 'https://admin.painggyishop.cyou/api/supabase';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlamZoc3V3YWptemlrbXVkbWNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA4NzUsImV4cCI6MjEwMzMzNjg3NX0.x3EVXbqCmrq0yiGlKI6GrWadKWU9TuXKs5F3w8uJNQA';
const supabase = createClient(supabaseUrl, supabaseKey);

type CategoryGroup = 'game' | 'voucher' | 'vpn';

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

const TWINKLE_DOTS = [
  { top: '6%', left: '12%', size: 3, dur: '3.2s', delay: '0.2s', color: '#FFFFFF' },
  { top: '14%', left: '28%', size: 2, dur: '4.1s', delay: '1.1s', color: '#C3A9E0' },
  { top: '9%', left: '54%', size: 3, dur: '2.9s', delay: '0.7s', color: '#4C9AB2' },
  { top: '18%', left: '76%', size: 2.5, dur: '3.8s', delay: '1.8s', color: '#FFFFFF' },
  { top: '26%', left: '18%', size: 2, dur: '4.4s', delay: '0.4s', color: '#C3A9E0' },
  { top: '31%', left: '43%', size: 3, dur: '3.5s', delay: '2.1s', color: '#FFFFFF' },
  { top: '28%', left: '88%', size: 2.5, dur: '3.1s', delay: '1.3s', color: '#4C9AB2' },
  { top: '42%', left: '8%', size: 3, dur: '4.0s', delay: '0.9s', color: '#FFFFFF' },
  { top: '47%', left: '65%', size: 2, dur: '3.3s', delay: '1.6s', color: '#C3A9E0' },
  { top: '53%', left: '82%', size: 3, dur: '4.6s', delay: '0.5s', color: '#FFFFFF' },
  { top: '61%', left: '22%', size: 2.5, dur: '3.7s', delay: '2.4s', color: '#4C9AB2' },
  { top: '68%', left: '49%', size: 2, dur: '4.2s', delay: '1.0s', color: '#C3A9E0' },
  { top: '74%', left: '91%', size: 3, dur: '3.4s', delay: '1.9s', color: '#FFFFFF' },
  { top: '81%', left: '15%', size: 2.5, dur: '3.9s', delay: '0.3s', color: '#C3A9E0' },
  { top: '86%', left: '61%', size: 3, dur: '4.5s', delay: '1.4s', color: '#4C9AB2' },
  { top: '91%', left: '37%', size: 2, dur: '3.1s', delay: '2.2s', color: '#FFFFFF' },
];

const FOUR_POINT_SPARKLES = [
  { top: '11%', left: '19%', size: 20, dur: '4.2s', delay: '0.3s', color: '#F5F0DC' },
  { top: '22%', left: '68%', size: 16, dur: '5.0s', delay: '1.5s', color: '#C3A9E0' },
  { top: '38%', left: '84%', size: 22, dur: '4.6s', delay: '0.8s', color: '#F5F0DC' },
  { top: '57%', left: '11%', size: 15, dur: '3.9s', delay: '2.0s', color: '#4C9AB2' },
  { top: '72%', left: '74%', size: 18, dur: '4.8s', delay: '1.1s', color: '#C3A9E0' },
  { top: '84%', left: '29%', size: 14, dur: '4.3s', delay: '1.7s', color: '#F5F0DC' },
];

const SHOOTING_STARS = [
  { top: '4%', left: '78%', duration: '5.5s', delay: '0.5s' },
  { top: '12%', left: '95%', duration: '6.2s', delay: '2.8s' },
  { top: '2%', left: '52%', duration: '5.8s', delay: '5.1s' },
  { top: '24%', left: '88%', duration: '6.5s', delay: '7.4s' },
  { top: '18%', left: '64%', duration: '5.2s', delay: '9.6s' },
];

function CelestialSkyOverlay() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gradient-to-br from-[#191252] via-[#281E76] to-[#413C8F]">
      <div className="absolute -top-28 -left-24 w-[460px] h-[460px] rounded-full bg-[#C3A9E0]/25 blur-[135px]" />
      <div className="absolute top-[25%] right-[-10%] w-[480px] h-[480px] rounded-full bg-[#4C9AB2]/25 blur-[140px]" />
      <div className="absolute bottom-[-12%] left-[20%] w-[460px] h-[460px] rounded-full bg-[#413C8F]/60 blur-[130px]" />

      <div className="absolute top-12 right-8 md:right-16 opacity-20 animate-float-moon">
        <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
          <path
            d="M68 14C46.5 14 29 31.5 29 53C29 74.5 46.5 92 68 92C75.5 92 82.5 89.8 88.5 86C73 84.5 61 71.4 61 55.5C61 39.6 73 26.5 88.5 25C82.5 18.2 75.5 14 68 14Z"
            fill="#F5F0DC"
          />
        </svg>
      </div>

      {TWINKLE_DOTS.map((star, idx) => (
        <span
          key={`dot-${idx}`}
          className="absolute rounded-full animate-twinkle"
          style={
            {
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              boxShadow: `0 0 8px ${star.color}`,
              '--duration': star.dur,
              '--delay': star.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {FOUR_POINT_SPARKLES.map((sp, idx) => (
        <svg
          key={`sparkle-${idx}`}
          className="absolute animate-sparkle"
          width={sp.size}
          height={sp.size}
          viewBox="0 0 24 24"
          fill="none"
          style={
            {
              top: sp.top,
              left: sp.left,
              '--duration': sp.dur,
              '--delay': sp.delay,
            } as React.CSSProperties
          }
        >
          <path
            d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
            fill={sp.color}
          />
        </svg>
      ))}

      {SHOOTING_STARS.map((s, idx) => (
        <div
          key={`shoot-${idx}`}
          className="shooting-star"
          style={
            {
              top: s.top,
              left: s.left,
              '--shoot-duration': s.duration,
              '--shoot-delay': s.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

const initialGamePrices: Record<string, any[]> = {
  mobile_legends_global: [
    { id: 'mlbb_1', name: '55 Diamonds', price: 3461, bonus: 'No bonus', base_usd: 0.72 },
    { id: 'mlbb_2', name: '165 Diamonds', price: 10372, bonus: 'No bonus', base_usd: 2.19 },
    { id: 'mlbb_3', name: '275 Diamonds', price: 16636, bonus: 'No bonus', base_usd: 3.71 },
    { id: 'mlbb_4', name: '565 Diamonds', price: 34160, bonus: 'No bonus', base_usd: 7.44 },
    { id: 'mlbb_5', name: 'Weekly Pass', price: 6600, bonus: 'No bonus', base_usd: 1.28 },
    { id: 'mlbb_6', name: 'Weekly Pass x 2', price: 13200, bonus: 'No bonus', base_usd: 2.56 },
    { id: 'mlbb_7', name: 'Weekly Pass x 3', price: 19800, bonus: 'No bonus', base_usd: 3.84 },
    { id: 'mlbb_8', name: 'Weekly Pass x 4', price: 26400, bonus: 'No bonus', base_usd: 5.12 },
    { id: 'mlbb_9', name: 'Weekly Pass x 5', price: 33000, bonus: 'No bonus', base_usd: 6.40 },
    { id: 'mlbb_10', name: 'Twilight Pass', price: 35712, bonus: 'No bonus', base_usd: 7.69 },
    { id: 'mlbb_11', name: 'Weekly Elite Bundle', price: 3461, bonus: 'No bonus', base_usd: 0.75 },
    { id: 'mlbb_12', name: 'Monthly Epic Bundle', price: 17434, bonus: 'No bonus', base_usd: 3.70 },
    { id: 'mlbb_13', name: '86 Diamonds', price: 5457, bonus: 'No bonus', base_usd: 1.02 },
    { id: 'mlbb_14', name: '172 Diamonds', price: 10824, bonus: 'No bonus', base_usd: 2.04 },
    { id: 'mlbb_15', name: '257 Diamonds', price: 15678, bonus: 'No bonus', base_usd: 3.05 },
    { id: 'mlbb_16', name: '343 Diamonds', price: 21134, bonus: 'No bonus', base_usd: 4.63 },
    { id: 'mlbb_17', name: '429 Diamonds', price: 26502, bonus: 'No bonus', base_usd: 7.09 },
    { id: 'mlbb_18', name: '514 Diamonds', price: 31355, bonus: 'No bonus', base_usd: 7.72 },
    { id: 'mlbb_19', name: '600 Diamonds', price: 36812, bonus: 'No bonus', base_usd: 8.15 },
    { id: 'mlbb_20', name: '705 Diamonds', price: 42588, bonus: 'No bonus', base_usd: 8.79 },
    { id: 'mlbb_21', name: '792 Diamonds', price: 48045, bonus: 'No bonus', base_usd: 11.81 },
    { id: 'mlbb_22', name: '878 Diamonds', price: 53412, bonus: 'No bonus', base_usd: 15.43 },
    { id: 'mlbb_23', name: '963 Diamonds', price: 58266, bonus: 'No bonus', base_usd: 17.76 },
    { id: 'mlbb_24', name: '1049 Diamonds', price: 63722, bonus: 'No bonus', base_usd: 23.55 },
    { id: 'mlbb_25', name: '1135 Diamonds', price: 69090, bonus: 'No bonus', base_usd: 24.45 },
    { id: 'mlbb_26', name: '1220 Diamonds', price: 73943, bonus: 'No bonus', base_usd: 26.60 },
    { id: 'mlbb_27', name: '1412 Diamonds', price: 85176, bonus: 'No bonus', base_usd: 30.87 },
    { id: 'mlbb_28', name: '1584 Diamonds', price: 96000, bonus: 'No bonus', base_usd: 40.76 },
    { id: 'mlbb_29', name: '1669 Diamonds', price: 100854, bonus: 'No bonus', base_usd: 44.37 },
    { id: 'mlbb_30', name: '1755 Diamonds', price: 106310, bonus: 'No bonus', base_usd: 47.24 },
    { id: 'mlbb_31', name: '1841 Diamonds', price: 111678, bonus: 'No bonus', base_usd: 61.14 },
    { id: 'mlbb_32', name: '2195 Diamonds', price: 128918, bonus: 'No bonus', base_usd: 66.99 },
    { id: 'mlbb_33', name: '2538 Diamonds', price: 150052, bonus: 'No bonus', base_usd: 77.17 },
    { id: 'mlbb_34', name: '2901 Diamonds', price: 171506, bonus: 'No bonus', base_usd: 101.90 },
    { id: 'mlbb_35', name: '3073 Diamonds', price: 182330, bonus: 'No bonus', base_usd: 111.28 },
    { id: 'mlbb_36', name: '3688 Diamonds', price: 215069, bonus: 'No bonus', base_usd: 117.90 },
    { id: 'mlbb_37', name: '3945 Diamonds', price: 230747, bonus: 'No bonus', base_usd: 126.69 },
    { id: 'mlbb_38', name: '4031 Diamonds', price: 236204, bonus: 'No bonus', base_usd: 129.68 },
    { id: 'mlbb_39', name: '4566 Diamonds', price: 268482, bonus: 'No bonus', base_usd: 147.41 },
    { id: 'mlbb_40', name: '5100 Diamonds', price: 300245, bonus: 'No bonus', base_usd: 164.84 },
    { id: 'mlbb_41', name: '5532 Diamonds', price: 324734, bonus: 'No bonus', base_usd: 178.29 },
    { id: 'mlbb_42', name: '6055 Diamonds', price: 354812, bonus: 'No bonus', base_usd: 194.81 },
    { id: 'mlbb_43', name: '6752 Diamonds', price: 398677, bonus: 'No bonus', base_usd: 218.89 },
    { id: 'mlbb_44', name: '7030 Diamonds', price: 415366, bonus: 'No bonus', base_usd: 228.05 },
    { id: 'mlbb_45', name: '7727 Diamonds', price: 453651, bonus: 'No bonus', base_usd: 249.07 },
    { id: 'mlbb_46', name: '9288 Diamonds', price: 539360, bonus: 'No bonus', base_usd: 296.13 }
  ],
  mobile_legends_brazil: [
    { id: '50_5_diamonds_first_top_up_bonus', name: '55 Diamonds', price: 3500, bonus: 'No bonus', base_usd: 0.72 },
    { id: '78_8_diamonds', name: '86 Diamonds', price: 5500, bonus: 'No bonus', base_usd: 1.02 },
    { id: 'weekly_pass', name: 'Weekly Pass', price: 6600, bonus: 'No bonus', base_usd: 1.28 },
    { id: '156_16_diamonds', name: '172 Diamonds', price: 10800, bonus: 'No bonus', base_usd: 2.04 },
    { id: '150_15_diamonds_first_top_up_bonus', name: '165 Diamonds', price: 10400, bonus: 'No bonus', base_usd: 2.22 },
    { id: '234_23_diamonds', name: '257 Diamonds', price: 16100, bonus: 'No bonus', base_usd: 3.05 },
    { id: '310_34_diamonds', name: '344 Diamonds', price: 21500, bonus: 'No bonus', base_usd: 4.63 },
    { id: '250_25_diamonds_first_top_up_bonus', name: '275 Diamonds', price: 17000, bonus: 'No bonus', base_usd: 3.71 },
    { id: '482_diamonds', name: '482 Diamonds', price: 30000, bonus: 'No bonus', base_usd: 7.09 },
    { id: '465_51_diamonds', name: '516 Diamonds', price: 26300, bonus: 'No bonus', base_usd: 7.72 },
    { id: '500_65_diamonds_first_top_up_bonus', name: '565 Diamonds', price: 34100, bonus: 'No bonus', base_usd: 7.44 },
    { id: 'twilight_pass', name: 'Twilight Pass', price: 35700, bonus: 'No bonus', base_usd: 7.69 },
    { id: '625_81_diamonds', name: '706 Diamonds', price: 43000, bonus: 'No bonus', base_usd: 8.79 },
    { id: '1860_335_diamonds', name: '2195 Diamonds', price: 128900, bonus: 'No bonus', base_usd: 26.60 },
    { id: '3099_589_diamonds', name: '3688 Diamonds', price: 215000, bonus: 'No bonus', base_usd: 44.37 },
    { id: '4649_883_diamonds', name: '5532 Diamonds', price: 324700, bonus: 'No bonus', base_usd: 66.99 },
    { id: '7740_1548_diamonds', name: '9288 Diamonds', price: 539300, bonus: 'No bonus', base_usd: 111.28 }
  ],
  mobile_legends_philippines: [
    { id: '10_1_diamonds', name: '11 Diamonds', price: 900, bonus: 'No bonus', base_usd: 0.16 },
    { id: '20_2_diamonds', name: '22 Diamonds', price: 1800, bonus: 'No bonus', base_usd: 0.31 },
    { id: '51_5_diamonds', name: '56 Diamonds', price: 4300, bonus: 'No bonus', base_usd: 0.77 },
    { id: '50_5_diamonds_first_top_up_bonus', name: '55 Diamonds', price: 4200, bonus: 'No bonus', base_usd: 0.73 },
    { id: 'weekly_diamond_pass', name: 'Weekly Diamond Pass', price: 8800, bonus: 'No bonus', base_usd: 1.28 },
    { id: '102_10_diamonds', name: '112 Diamonds', price: 8500, bonus: 'No bonus', base_usd: 1.54 },
    { id: '153_15_diamonds', name: '168 Diamonds', price: 13500, bonus: 'No bonus', base_usd: 2.16 },
    { id: '203_20_diamonds', name: '223 Diamonds', price: 17000, bonus: 'No bonus', base_usd: 3.09 },
    { id: '150_15_diamonds_first_top_up_bonus', name: '165 Diamonds', price: 12500, bonus: 'No bonus', base_usd: 2.22 },
    { id: '303_33_diamonds', name: '336 Diamonds', price: 25500, bonus: 'No bonus', base_usd: 4.63 },
    { id: '250_25_diamonds_first_top_up_bonus', name: '275 Diamonds', price: 21500, bonus: 'No bonus', base_usd: 3.71 },
    { id: 'twilight_pass', name: 'Twilight Pass', price: 43500, bonus: 'No bonus', base_usd: 7.69 },
    { id: '504_66_diamonds', name: '570 Diamonds', price: 42000, bonus: 'No bonus', base_usd: 7.72 },
    { id: '500_65_diamonds_first_top_up_bonus', name: '565 Diamonds', price: 43000, bonus: 'No bonus', base_usd: 7.44 },
    { id: '1007_156_diamonds', name: '1163 Diamonds', price: 84000, bonus: 'No bonus', base_usd: 15.43 },
    { id: '2015_383_diamonds', name: '2398 Diamonds', price: 169000, bonus: 'No bonus', base_usd: 30.87 },
    { id: '5035_1007_diamonds', name: '6042 Diamonds', price: 420000, bonus: 'No bonus', base_usd: 77.17 }
  ],
  pubg_mobile_manual: [
    { id: '60_uc', name: '60 UC', price: 4106, bonus: 'No bonus', base_usd: 0.86 },
    { id: '325_uc', name: '325 UC', price: 20529, bonus: 'No bonus', base_usd: 4.26 },
    { id: '660_uc', name: '660 UC', price: 41059, bonus: 'No bonus', base_usd: 8.43 },
    { id: '1800_uc', name: '1800 UC', price: 100000, bonus: 'No bonus', base_usd: 20.78 },
    { id: '3850_uc', name: '3850 UC', price: 200000, bonus: 'No bonus', base_usd: 41.94 },
    { id: '8100_uc', name: '8100 UC', price: 400000, bonus: 'No bonus', base_usd: 83.30 }
  ],
  ucPack: [
    { id: 'ucp_1', name: 'First Purchase Pack', price: 4100, bonus: 'No bonus', base_usd: 0.82 },
    { id: 'ucp_2', name: 'Prime (1 Month)', price: 4100, bonus: 'No bonus', base_usd: 0.82 },
    { id: 'ucp_3', name: 'Weekly Deal Pack 1', price: 4200, bonus: 'No bonus', base_usd: 0.84 },
    { id: 'ucp_4', name: 'Upgradable Firearm Materials Pack', price: 12300, bonus: 'No bonus', base_usd: 2.48 },
    { id: 'ucp_5', name: 'Prime (3 Months)', price: 12300, bonus: 'No bonus', base_usd: 2.48 },
    { id: 'ucp_6', name: 'Weekly Mythic Emblem Value Pack', price: 12400, bonus: 'No bonus', base_usd: 2.54 },
    { id: 'ucp_7', name: 'Weekly Deal Pack 2', price: 12400, bonus: 'No bonus', base_usd: 2.54 },
    { id: 'ucp_8', name: 'Mythic Emblem Pack', price: 20400, bonus: 'No bonus', base_usd: 4.13 },
    { id: 'ucp_9', name: 'Prime (6 Months)', price: 24400, bonus: 'No bonus', base_usd: 4.95 },
    { id: 'ucp_10', name: 'Elite Pass LV1-50', price: 24800, bonus: 'No bonus', base_usd: 5.10 },
    { id: 'ucp_11', name: 'Prime Plus (1 Month)', price: 40700, bonus: 'No bonus', base_usd: 8.24 },
    { id: 'ucp_12', name: 'Prime (12 Months)', price: 48800, bonus: 'No bonus', base_usd: 9.90 },
    { id: 'ucp_13', name: 'Elite Pass LV1-100', price: 49700, bonus: 'No bonus', base_usd: 10.18 },
    { id: 'ucp_14', name: 'Prime Plus (3 Months)', price: 122000, bonus: 'No bonus', base_usd: 24.75 },
    { id: 'ucp_15', name: 'Elite Pass Plus LV1-100', price: 123100, bonus: 'No bonus', base_usd: 25.47 },
    { id: 'ucp_16', name: 'Prime Plus (6 Months)', price: 243900, bonus: 'No bonus', base_usd: 49.49 },
    { id: 'ucp_17', name: 'Prime Plus (12 Months)', price: 487800, bonus: 'No bonus', base_usd: 98.97 }
  ],
  telegram: [
    { id: 'tg_1', name: '50 Stars', price: 3552, bonus: 'No bonus', base_usd: 0.75 },
    { id: 'tg_2', name: '75 Stars', price: 5306, bonus: 'No bonus', base_usd: 1.13 },
    { id: 'tg_3', name: '100 Stars', price: 7058, bonus: 'No bonus', base_usd: 1.50 },
    { id: 'tg_4', name: '150 Stars', price: 10587, bonus: 'No bonus', base_usd: 2.25 },
    { id: 'tg_5', name: '250 Stars', price: 17645, bonus: 'No bonus', base_usd: 3.75 },
    { id: 'tg_6', name: '350 Stars', price: 24703, bonus: 'No bonus', base_usd: 5.25 },
    { id: 'tg_7', name: '500 Stars', price: 35291, bonus: 'No bonus', base_usd: 7.50 },
    { id: 'tg_8', name: '750 Stars', price: 52936, bonus: 'No bonus', base_usd: 11.25 },
    { id: 'tg_9', name: '1K Stars', price: 70582, bonus: 'No bonus', base_usd: 15.00 },
    { id: 'tg_10', name: '1.5K Stars', price: 105873, bonus: 'No bonus', base_usd: 22.50 },
    { id: 'tg_11', name: '2.5K Stars', price: 176454, bonus: 'No bonus', base_usd: 37.50 },
    { id: 'tg_12', name: '5K Stars', price: 352908, bonus: 'No bonus', base_usd: 75.00 },
    { id: 'tg_13', name: '10K Stars', price: 705816, bonus: 'No bonus', base_usd: 150.00 },
    { id: 'tg_14', name: '3 months premium', price: 56420, bonus: 'No bonus', base_usd: 12.00 },
    { id: 'tg_15', name: '6 months premium', price: 75241, bonus: 'No bonus', base_usd: 22.00 },
    { id: 'tg_16', name: '12 months premium', price: 136412, bonus: 'No bonus', base_usd: 40.00 }
  ],
  app_store_itunes_us: [
    { id: '2_usd', name: '2 USD', price: 10000, bonus: 'No bonus', base_usd: 2.20 },
    { id: '3_usd', name: '3 USD', price: 15000, bonus: 'No bonus', base_usd: 3.30 },
    { id: '5_usd', name: '5 USD', price: 25000, bonus: 'No bonus', base_usd: 5.50 },
    { id: '10_usd', name: '10 USD', price: 47000, bonus: 'No bonus', base_usd: 10.35 },
    { id: '15_usd', name: '15 USD', price: 70000, bonus: 'No bonus', base_usd: 15.55 },
    { id: '20_usd', name: '20 USD', price: 94000, bonus: 'No bonus', base_usd: 20.70 },
    { id: '50_usd', name: '50 USD', price: 235000, bonus: 'No bonus', base_usd: 51.75 },
    { id: '100_usd', name: '100 USD', price: 470000, bonus: 'No bonus', base_usd: 103.50 }
  ],
  netflix_us: [
    { id: '15_usd', name: '15 USD', price: 63000, bonus: 'No bonus', base_usd: 14.21 },
    { id: '20_usd', name: '20 USD', price: 84000, bonus: 'No bonus', base_usd: 18.55 },
    { id: '25_usd', name: '25 USD', price: 107500, bonus: 'No bonus', base_usd: 23.28 },
    { id: '30_usd', name: '30 USD', price: 126500, bonus: 'No bonus', base_usd: 27.84 },
    { id: '50_usd', name: '50 USD', price: 211000, bonus: 'No bonus', base_usd: 45.86 },
    { id: '100_usd', name: '100 USD', price: 437500, bonus: 'No bonus', base_usd: 93.55 }
  ],
  roblox_global: [
    { id: '50_robux', name: '50 Robux', price: 4000, bonus: 'No bonus', base_usd: 0.87 },
    { id: '100_robux', name: '100 Robux', price: 6500, bonus: 'No bonus', base_usd: 1.43 },
    { id: '800_robux', name: '800 Robux', price: 40300, bonus: 'No bonus', base_usd: 8.94 },
    { id: '1000_robux', name: '1000 Robux', price: 50000, bonus: 'No bonus', base_usd: 11.11 },
    { id: '2000_robux', name: '2000 Robux', price: 99000, bonus: 'No bonus', base_usd: 22.00 },
    { id: '4500_robux', name: '4500 Robux', price: 213800, bonus: 'No bonus', base_usd: 47.50 },
    { id: '10000_robux', name: '10000 Robux', price: 438800, bonus: 'No bonus', base_usd: 97.50 }
  ],
  roblox_id: [
    { id: '50000_idr', name: '50000 IDR', price: 11500, bonus: 'No bonus', base_usd: 2.49 },
    { id: '100000_idr', name: '100000 IDR', price: 23000, bonus: 'No bonus', base_usd: 5.07 },
    { id: '300000_idr', name: '300000 IDR', price: 75000, bonus: 'No bonus', base_usd: 16.59 },
    { id: '500000_idr', name: '500000 IDR', price: 124000, bonus: 'No bonus', base_usd: 27.49 }
  ],
  roblox_robux_us: [
    { id: '50_robux', name: '50 Robux', price: 4000, bonus: 'No bonus', base_usd: 0.89 },
    { id: '100_robux', name: '100 Robux', price: 7600, bonus: 'No bonus', base_usd: 1.68 },
    { id: '555_robux', name: '555 Robux', price: 23000, bonus: 'No bonus', base_usd: 5.07 },
    { id: '1000_robux', name: '1000 Robux', price: 40500, bonus: 'No bonus', base_usd: 9.00 },
    { id: '2500_robux', name: '2500 Robux', price: 105500, bonus: 'No bonus', base_usd: 23.37 },
    { id: '11000_robux', name: '11000 Robux', price: 420500, bonus: 'No bonus', base_usd: 93.42 }
  ],
  minecraft_minecoins: [
    { id: '330_minecoins', name: '330 Minecoins', price: 18600, bonus: 'No bonus', base_usd: 4.12 },
    { id: '1720_minecoins', name: '1720 Minecoins', price: 36500, bonus: 'No bonus', base_usd: 8.07 },
    { id: '3500_minecoins', name: '3500 Minecoins', price: 50800, bonus: 'No bonus', base_usd: 11.27 },
    { id: '8800_minecoins', name: '8800 Minecoins', price: 200800, bonus: 'No bonus', base_usd: 44.62 }
  ],
  discord_global: [
    { id: 'discord_basic_1_month_subscription', name: 'Discord Basic: 1 Month', price: 20000, bonus: 'No bonus', base_usd: 4.38 },
    { id: 'discord_nitro_1_month_subscription', name: 'Discord Nitro: 1 Month', price: 40000, bonus: 'No bonus', base_usd: 8.78 },
    { id: 'discord_nitro_12_months_subscription', name: 'Discord Nitro: 12 Months', price: 400000, bonus: 'No bonus', base_usd: 87.87 }
  ],
  magic_chess_gogo_global: [
    { id: '11_diamonds', name: '11 Diamonds', price: 900, bonus: 'No bonus', base_usd: 0.19 },
    { id: '22_diamonds', name: '22 Diamonds', price: 1700, bonus: 'No bonus', base_usd: 0.36 },
    { id: '56_diamonds', name: '56 Diamonds', price: 4200, bonus: 'No bonus', base_usd: 0.90 },
    { id: 'first_recharge_100_50_50_bonus', name: 'First Recharge 100 (50+50)', price: 4400, bonus: 'No bonus', base_usd: 0.94 },
    { id: '112_diamonds', name: '112 Diamonds', price: 8300, bonus: 'No bonus', base_usd: 1.78 },
    { id: 'weekly_card', name: 'Weekly Card', price: 8800, bonus: 'No bonus', base_usd: 1.89 },
    { id: 'first_recharge_300_150_150_bonus', name: 'First Recharge 300 (150+150)', price: 13000, bonus: 'No bonus', base_usd: 2.79 },
    { id: '223_diamonds', name: '223 Diamonds', price: 16600, bonus: 'No bonus', base_usd: 3.56 },
    { id: 'first_recharge_500_250_250_bonus', name: 'First Recharge 500 (250+250)', price: 21500, bonus: 'No bonus', base_usd: 4.62 },
    { id: '336_diamonds', name: '336 Diamonds', price: 24900, bonus: 'No bonus', base_usd: 5.35 },
    { id: '570_diamonds', name: '570 Diamonds', price: 41400, bonus: 'No bonus', base_usd: 8.90 },
    { id: 'first_recharge_1000_500_500_bonus', name: 'First Recharge 1000 (500+500)', price: 43400, bonus: 'No bonus', base_usd: 9.33 },
    { id: '1163_diamonds', name: '1163 Diamonds', price: 82900, bonus: 'No bonus', base_usd: 17.82 },
    { id: '2398_diamonds', name: '2398 Diamonds', price: 165700, bonus: 'No bonus', base_usd: 35.63 },
    { id: '6042_diamonds', name: '6042 Diamonds', price: 414100, bonus: 'No bonus', base_usd: 89.05 }
  ],
  heartopia: [
    { id: '20_heart_diamond', name: '20 Heart Diamond', price: 2500, bonus: 'No bonus', base_usd: 0.53 },
    { id: '60_heart_diamond', name: '60 Heart Diamond', price: 4800, bonus: 'No bonus', base_usd: 1.03 },
    { id: 'gamg_formal_membership', name: 'GAMG Formal Membership', price: 15000, bonus: 'No bonus', base_usd: 3.22 },
    { id: '320_heart_diamond', name: '320 Heart Diamond', price: 24500, bonus: 'No bonus', base_usd: 5.26 },
    { id: 'festival_pack', name: 'Festival Pack', price: 24500, bonus: 'No bonus', base_usd: 5.26 },
    { id: 'festival_pack_upgrade', name: 'Festival Pack Upgrade', price: 31000, bonus: 'No bonus', base_usd: 6.66 },
    { id: '730_heart_diamond', name: '730 Heart Diamond', price: 55000, bonus: 'No bonus', base_usd: 11.82 },
    { id: 'supreme_festival_pack', name: 'Supreme Festival Pack', price: 55000, bonus: 'No bonus', base_usd: 11.82 },
    { id: '1370_heart_diamond', name: '1370 Heart Diamond', price: 100000, bonus: 'No bonus', base_usd: 21.50 },
    { id: '2130_heart_diamond', name: '2130 Heart Diamond', price: 155000, bonus: 'No bonus', base_usd: 33.33 },
    { id: '3550_heart_diamond', name: '3550 Heart Diamond', price: 250000, bonus: 'No bonus', base_usd: 53.76 },
    { id: '7050_heart_diamond', name: '7050 Heart Diamond', price: 500000, bonus: 'No bonus', base_usd: 107.52 }
  ],
  eafc_mobile_id: [
    { id: '40_fc_points', name: '40 FC Points', price: 1500, bonus: 'No bonus', base_usd: 0.32 },
    { id: '100_fc_points', name: '100 FC Points', price: 3800, bonus: 'No bonus', base_usd: 0.81 },
    { id: '520_fc_points', name: '520 FC Points', price: 18700, bonus: 'No bonus', base_usd: 4.02 },
    { id: '1070_fc_points', name: '1070 FC Points', price: 37600, bonus: 'No bonus', base_usd: 8.08 },
    { id: '2200_fc_points', name: '2200 FC Points', price: 77900, bonus: 'No bonus', base_usd: 16.75 },
    { id: '5750_fc_points', name: '5750 FC Points', price: 189300, bonus: 'No bonus', base_usd: 40.70 },
    { id: '12000_fc_points', name: '12000 FC Points', price: 378900, bonus: 'No bonus', base_usd: 81.48 }
  ],
  eafc_mobile_my: [
    { id: '40_fc_points', name: '40 FC Points', price: 2100, bonus: 'No bonus', base_usd: 0.45 },
    { id: '100_fc_points', name: '100 FC Points', price: 5200, bonus: 'No bonus', base_usd: 1.11 },
    { id: '520_fc_points', name: '520 FC Points', price: 25400, bonus: 'No bonus', base_usd: 5.46 },
    { id: '1070_fc_points', name: '1070 FC Points', price: 47800, bonus: 'No bonus', base_usd: 10.27 },
    { id: '2200_fc_points', name: '2200 FC Points', price: 101100, bonus: 'No bonus', base_usd: 21.74 },
    { id: '5750_fc_points', name: '5750 FC Points', price: 255700, bonus: 'No bonus', base_usd: 54.98 },
    { id: '12000_fc_points', name: '12000 FC Points', price: 511600, bonus: 'No bonus', base_usd: 110.02 }
  ],
  genshin_impact_login: [
    { id: '60', name: '60 Genesis Crystals', price: 3600, bonus: 'No bonus', base_usd: 0.77 },
    { id: 'blessing_of_the_welkin_moon', name: 'Blessing of the Welkin Moon', price: 18400, bonus: 'No bonus', base_usd: 3.95 },
    { id: '330', name: '300 + 30 Genesis Crystals', price: 18400, bonus: 'No bonus', base_usd: 3.95 },
    { id: 'gnostic_hymn', name: 'Gnostic Hymn', price: 37000, bonus: 'No bonus', base_usd: 7.95 },
    { id: '1090', name: '980 + 110 Genesis Crystals', price: 54800, bonus: 'No bonus', base_usd: 11.78 },
    { id: 'gnostic_chorus', name: 'Gnostic Chorus', price: 73300, bonus: 'No bonus', base_usd: 15.76 },
    { id: '2240', name: '1980 + 260 Genesis Crystals', price: 110400, bonus: 'No bonus', base_usd: 23.74 },
    { id: '3880', name: '3280 + 600 Genesis Crystals', price: 185000, bonus: 'No bonus', base_usd: 39.78 },
    { id: '8080', name: '6480 + 1600 Genesis Crystals', price: 363500, bonus: 'No bonus', base_usd: 78.17 }
  ],
  genshin_impact_global: [
    { id: '60_genesis_crystals', name: '60 Genesis Crystals', price: 4500, bonus: 'No bonus', base_usd: 0.96 },
    { id: 'blessing_of_the_welkin_moon', name: 'Blessing of the Welkin Moon', price: 22600, bonus: 'No bonus', base_usd: 4.86 },
    { id: '300_30_genesis_crystals', name: '300 + 30 Genesis Crystals', price: 22600, bonus: 'No bonus', base_usd: 4.86 },
    { id: '980_110_genesis_crystals', name: '980 + 110 Genesis Crystals', price: 67800, bonus: 'No bonus', base_usd: 14.58 },
    { id: '1980_260_genesis_crystals', name: '1980 + 260 Genesis Crystals', price: 135600, bonus: 'No bonus', base_usd: 29.16 },
    { id: '3280_600_genesis_crystals', name: '3280 + 600 Genesis Crystals', price: 226000, bonus: 'No bonus', base_usd: 48.60 },
    { id: '6480_1600_genesis_crystals', name: '6480 + 1600 Genesis Crystals', price: 452000, bonus: 'No bonus', base_usd: 97.20 }
  ],
  capcut: [
    { id: '1_month_eu_standard', name: '1 Month (EU) Standard', price: 38500, bonus: 'No bonus', base_usd: 8.27 },
    { id: '1_month_uk_standard', name: '1 Month (UK) Standard', price: 27500, bonus: 'No bonus', base_usd: 5.91 },
    { id: '1_month_us_standard', name: '1 Month (US) Standard', price: 74200, bonus: 'No bonus', base_usd: 15.95 },
    { id: '1_month_eu_pro', name: '1 Month (EU) Pro', price: 79700, bonus: 'No bonus', base_usd: 17.13 },
    { id: '1_month_uk_pro', name: '1 Month (UK) Pro', price: 79700, bonus: 'No bonus', base_usd: 17.13 },
    { id: '1_month_us_pro', name: '1 Month (US) Pro', price: 55000, bonus: 'No bonus', base_usd: 11.82 }
  ],
  smileCoin: [
    { id: 'smile_1', name: 'Brl 300', price: 25800, bonus: 'No bonus', base_usd: 5.54 },
    { id: 'smile_2', name: 'Brl 1000', price: 83800, bonus: 'No bonus', base_usd: 18.02 },
    { id: 'smile_3', name: 'Brl 5000', price: 419000, bonus: 'No bonus', base_usd: 90.10 }
  ],
  aniimo: [
    { id: 'an1', name: '60 Stars', price: 3900, bonus: 'No bonus', base_usd: 0.83 },
    { id: 'an2', name: '300 Stars', price: 23000, bonus: 'No bonus', base_usd: 4.94 },
    { id: 'an3', name: '980 Stars', price: 67100, bonus: 'No bonus', base_usd: 14.43 },
    { id: 'an4', name: '1980 Stars', price: 134100, bonus: 'No bonus', base_usd: 28.83 },
    { id: 'an5', name: '3280 Stars', price: 227400, bonus: 'No bonus', base_usd: 48.90 },
    { id: 'an6', name: '6480 Stars', price: 439000, bonus: 'No bonus', base_usd: 94.40 },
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
  ]
};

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
  eafc_mobile_id: ['eafc_mobile_id', 'eafc_id'],
  eafc_mobile_my: ['eafc_mobile_my', 'eafc_my'],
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

const glassCard =
  'bg-[#413C8F]/40 backdrop-blur-2xl border border-[#C3A9E0]/30 rounded-3xl shadow-[0_20px_45px_rgba(14,10,48,0.65),inset_0_1px_1px_rgba(195,169,224,0.4)]';
const glassSubCard =
  'bg-[#281E76]/45 backdrop-blur-xl border border-[#C3A9E0]/20 rounded-2xl shadow-[0_12px_28px_rgba(14,10,48,0.45),inset_0_1px_1px_rgba(195,169,224,0.25)]';
const glassIridescentCard =
  'bg-gradient-to-br from-[#C3A9E0]/30 via-[#413C8F]/50 to-[#4C9AB2]/35 backdrop-blur-2xl border border-[#C3A9E0]/45 rounded-3xl shadow-[0_22px_50px_rgba(40,30,118,0.55),inset_0_1px_2px_rgba(255,255,255,0.45)]';
const glassInput =
  'bg-[#191252]/65 border border-[#C3A9E0]/30 rounded-xl text-white placeholder-[#C3A9E0]/50 focus:border-[#4C9AB2] focus:bg-[#191252]/85 focus:ring-2 focus:ring-[#4C9AB2]/35 outline-none transition-all shadow-[inset_0_1px_1px_rgba(195,169,224,0.2)]';
const activeNavTab =
  'bg-gradient-to-r from-[#4C9AB2]/65 via-[#413C8F]/70 to-[#C3A9E0]/50 text-white border border-[#C3A9E0]/50 shadow-[0_10px_25px_rgba(76,154,178,0.35),inset_0_1px_1px_rgba(255,255,255,0.5)]';
const inactiveNavTab =
  'text-[#C3A9E0]/75 hover:text-white hover:bg-[#C3A9E0]/10 border border-transparent';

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
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'wallet' | 'users' | 'mapping' | 'calculator' | 'announcements' | 'jcplay' | 'fzr'>('dashboard');

  const [orders, setOrders] = useState<any[]>([]);
  const [walletTopups, setWalletTopups] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [gamePrices, setGamePrices] = useState(initialGamePrices);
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

  // 🌟 JCPlay Admin Control States 🌟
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
  const [jcLastOrderId, setJcLastOrderId] = useState('');
  const [jcQueryOrderId, setJcQueryOrderId] = useState('');
  const [jcQueryResult, setJcQueryResult] = useState<any>(null);
  const [jcStatusMsg, setJcStatusMsg] = useState('');

  // ⚡ FazerCards Auto Top-up States (Admin Panel Only) ⚡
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
    todaySales: 0, monthSales: 0, totalSales: 0, pendingOrders: 0, totalWalletAmount: 0, topGame: 'N/A', completionRate: 0, doneOrdersCount: 0, totalOrdersCount: 0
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
    Object.keys(pricesObj).forEach((cat) => {
      if (!fullGroupMap[cat]) {
        fullGroupMap[cat] = detectCategoryGroup(cat, dynamicCategoryNames[cat] || '');
      }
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
        dedup.set(`${cat}::${item.id}`, {
          id: String(item.id),
          category: String(cat),
          name: String(item.name || item.id),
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
          if (!cat) return;

          if (!updatedPrices[cat]) {
            updatedPrices[cat] = [];
          }

          const index = updatedPrices[cat].findIndex((i: any) => String(i.id) === String(dbItem.id));
          if (index !== -1) {
            updatedPrices[cat][index].price = dbItem.price;
            if (dbItem.name) updatedPrices[cat][index].name = dbItem.name;
            if (dbItem.bonus) updatedPrices[cat][index].bonus = dbItem.bonus;
            if (dbItem.base_usd && dbItem.base_usd > 0) {
              updatedPrices[cat][index].base_usd = dbItem.base_usd;
            }
          } else {
            updatedPrices[cat].push({
              id: dbItem.id,
              name: dbItem.name || dbItem.id,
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

        let tSales = 0, mSales = 0, allSales = 0, pCount = 0, dCount = 0;
        const gameCounts: Record<string, number> = {};

        data.forEach(order => {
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

        let popularGame = 'N/A', maxSells = 0;
        Object.entries(gameCounts).forEach(([name, count]) => {
          if (count > maxSells) { maxSells = count; popularGame = name; }
        });

        const rate = data.length > 0 ? Math.round((dCount / data.length) * 100) : 0;
        setStats(prev => ({ ...prev, todaySales: tSales, monthSales: mSales, totalSales: allSales, pendingOrders: pCount, topGame: popularGame, completionRate: rate, doneOrdersCount: dCount, totalOrdersCount: data.length }));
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
        const totalWallet = data.filter(topup => topup.status === 'done').reduce((sum, topup) => sum + (Number(topup.amount) || 0), 0);
        setStats(prev => ({ ...prev, totalWalletAmount: totalWallet }));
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
          price: order.price
        })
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
        fetchOrders(); fetchUsers();
      } catch (err: any) { alert('Error refunding: ' + err.message); }
    }
  };

  const approveWalletTopup = async (id: string, email: string, amount: number) => {
    if (!window.confirm(`Email အကောင့် ${email} သို့ ငွေ ${amount} Ks ဖြည့်သွင်းပေးမည်မှာ သေချာပါသလား?`)) return;
    try {
      const { data: walletData } = await supabase.from('users_wallet').select('balance').eq('email', email).single();
      let newBalance = amount;
      if (walletData) {
        newBalance += walletData.balance;
        await supabase.from('users_wallet').update({ balance: newBalance }).eq('email', email);
      } else {
        await supabase.from('users_wallet').insert([{ email: email, balance: newBalance }]);
      }
      await supabase.from('wallet_history').update({ status: 'done' }).eq('id', id);
      fetchWalletTopups(); fetchUsers();
      alert('✅ Wallet သို့ ငွေဖြည့်သွင်းခြင်း အောင်မြင်ပါသည်!');
    } catch (err: any) { alert('Error approving wallet: ' + err.message); }
  };

  const deleteWalletTopup = async (id: string) => {
    if (window.confirm('သေချာပြီလား? ငွေဖြည့်မှတ်တမ်းကို ဖျက်ပစ်ပါမည်။')) {
      await supabase.from('wallet_history').delete().eq('id', id);
      fetchWalletTopups();
    }
  };

  const downloadCSV = (data: any[], filename: string) => {
    if (data.length === 0) return alert('ထုတ်ယူစရာ ဒေတာမရှိပါ။');
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(obj => Object.values(obj).map(val => `"${val}"`).join(',')).join('\n');
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  const filteredOrders = orders.filter(o => {
    const matchSearch = (o.user_email || '').toLowerCase().includes(orderSearch.toLowerCase()) ||
                        (o.player_id || '').toLowerCase().includes(orderSearch.toLowerCase()) ||
                        (o.item_name || '').toLowerCase().includes(orderSearch.toLowerCase());
    const matchStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    return matchSearch && matchStatus;
  });
  const paginatedOrders = filteredOrders.slice((orderPage - 1) * itemsPerPage, orderPage * itemsPerPage);
  const totalOrderPages = Math.ceil(filteredOrders.length / itemsPerPage);

  const filteredWalletTopups = walletTopups.filter(w => {
    const matchSearch = (w.email || '').toLowerCase().includes(walletSearch.toLowerCase());
    const matchStatus = walletStatusFilter === 'all' || w.status === walletStatusFilter;
    return matchSearch && matchStatus;
  });
  const paginatedWallet = filteredWalletTopups.slice((walletPage - 1) * itemsPerPage, walletPage * itemsPerPage);
  const totalWalletPages = Math.ceil(filteredWalletTopups.length / itemsPerPage);

  const filteredUsers = usersList.filter(u => (u.email || '').toLowerCase().includes(userSearch.toLowerCase()));
  const paginatedUsers = filteredUsers.slice((userPage - 1) * itemsPerPage, userPage * itemsPerPage);
  const totalUserPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const applyBulkPricing = () => {
    if (window.confirm(`Rate: ${bulkRate} Ks\nProfit: ${bulkMargin}%\nBase USD ဖြည့်ထားသော Item များအားလုံး ဈေးနှုန်း Auto ပြောင်းလဲမည်မှာ သေချာပါသလား?`)) {
      const updatedPrices = { ...gamePrices };
      let changedCount = 0;
      Object.keys(updatedPrices).forEach(cat => {
        updatedPrices[cat] = updatedPrices[cat].map(item => {
          if (item.base_usd && item.base_usd > 0) {
            const costInMmk = item.base_usd * bulkRate;
            const finalPrice = Math.ceil(costInMmk + (costInMmk * (bulkMargin / 100)));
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

  // 📥 FazerCards ထဲက Category + Item အားလုံးကို Group ခွဲပြီး Import + Save လုပ်ခြင်း 📥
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

        const existingIdx = updatedPrices[cid].findIndex((it: any) => String(it.id) === oid);
        if (existingIdx !== -1) {
          updatedPrices[cid][existingIdx] = {
            ...updatedPrices[cid][existingIdx],
            name: title,
            base_usd: usd,
            price: sellMmk,
            bonus: 'FZR Auto',
          };
        } else {
          updatedPrices[cid].push({
            id: oid,
            name: title,
            price: sellMmk,
            bonus: 'FZR Auto',
            base_usd: usd,
          });
        }

        nextLiveMap[`${cid}::${oid}`] = true;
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
        `✅ FazerCards မှ Category ${importedCategories.size} ခုနှင့် Item ${importedCount} ခုလုံးကို Games / Vouchers / VPN အလိုက် သီးသန့်ခွဲပြီး Save လုပ်ပြီးပါပြီ!`
      );
    } catch (err: any) {
      setPriceSyncDebug('❌ Import Error: ' + err.message);
    } finally {
      setIsImportingAllFzr(false);
    }
  };

  // ⚡ FazerCards ယနေ့ USD ဈေးအသစ်များ ဆွဲယူပြီး Auto တွက် + Save လုပ်ခြင်း ⚡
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
          const idLower = String(item.id || '').toLowerCase();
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
              if (!liveUsd) {
                const wpMult = (item.name || '').toLowerCase().match(/weekly\s*pass\s*x\s*(\d+)/);
                if (wpMult) {
                  const singleWp = byCatAndSig.get(`${c}::weekly_pass`);
                  if (singleWp && singleWp > 0) {
                    liveUsd = Number((singleWp * Number(wpMult[1])).toFixed(4));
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
    } finally { setIsSaving(false); }
  };

  const handlePriceChange = (category: keyof typeof gamePrices, id: string, newPrice: string, field: 'price' | 'base_usd') => {
    let sanitizedPrice = newPrice.replace(/[^0-9.]/g, '');
    if (sanitizedPrice.length > 1 && sanitizedPrice.startsWith('0') && !sanitizedPrice.startsWith('0.')) {
      sanitizedPrice = sanitizedPrice.replace(/^0+/, '');
    }
    setGamePrices(prev => ({
      ...prev,
      [category]: prev[category].map(item => {
        if (item.id !== id) return item;
        if (field === 'base_usd') {
          const usdVal = Number(sanitizedPrice) || 0;
          const autoMmk = usdVal > 0 ? Math.ceil(usdVal * bulkRate + usdVal * bulkRate * (bulkMargin / 100)) : item.price;
          return { ...item, base_usd: sanitizedPrice, price: autoMmk };
        }
        return { ...item, [field]: sanitizedPrice };
      })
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
      setAnnTitle(''); setAnnMessage('');
    } catch (err: any) { alert('Error: ' + err.message); } finally { setIsSendingAnn(false); }
  };

  // ၁။ Prices & Balance Fetch (Main domain painggyishop.cyou)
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

  // ၂။ Direct Code Order Fetch (Main domain painggyishop.cyou + adminDirect: true)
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

  // ၃။ Order Status Query Fetch (Main domain painggyishop.cyou)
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

  // ⚡ FazerCards: USD Balance Fetch (/api?action=balance) ⚡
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
    } catch {
      // Ignore if balance endpoint is unavailable on FZR API
    }
  };

  // ⚡ FazerCards (Admin Panel): Offers Fetch (/api?action=offers) ⚡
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
      const list = Array.isArray(data) ? data : (data?.data || data?.offers || []);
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

  // ⚡ FazerCards (Admin Panel): Balance + Categories Fetch (/api?action=categories) ⚡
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
      const cats = Array.isArray(data) ? data : (data?.data || data?.categories || []);
      setFzrCategories(cats);
      const firstCatId = fzrCategoryId || (cats[0]?.category_id || cats[0]?.id || '');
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

  // ⚡ FazerCards (Admin Panel): Auto Top-up Order (POST /api) ⚡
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

  // ⚡ FazerCards (Admin Panel): Order Status Query (GET /api?action=order) ⚡
  const handleFzrQueryOrder = async () => {
    if (!fzrQueryOrderId.trim()) return;
    setFzrStatusMsg('FazerCards Order စစ်ဆေးနေပါသည်...');
    try {
      const res = await fetch(
        `/api?action=order&orderId=${encodeURIComponent(fzrQueryOrderId.trim())}`
      );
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
    mobile_legends_global: 'Mobile Legends (Global)', mobile_legends_brazil: 'Mobile Legends (BR)', mobile_legends_philippines: 'Mobile Legends (PH)', pubg_mobile_manual: 'PUBG UC', telegram: 'Telegram Premium', genshin_impact_global: 'Genshin Impact (Global)',
    magic_chess_gogo_global: 'Magic Chess Go Go', ucPack: 'UC Packs', heartopia: 'Heartopia', eafc_mobile_id: 'EAFC Mobile (ID)', eafc_mobile_my: 'EAFC Mobile (MY)',
    genshin_impact_login: 'Genshin Impact (Login)', capcut: 'CapCut', discord_global: 'Discord (Global)', app_store_itunes_us: 'App Store & iTunes (US)', netflix_us: 'Netflix (US)',
    roblox_global: 'Roblox (Global)', roblox_id: 'Roblox (ID)', roblox_robux_us: 'Roblox Robux (US)', minecraft_minecoins: 'Minecraft (Minecoins)', smileCoin: 'Smile Coin', aniimo: 'Aniimo',
    spotify: 'Spotify Premium', jumpjump: 'Jump Jump VPN', expressvpn: 'Express VPN',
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

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-[#191252] font-sans relative overflow-hidden text-white">
        <CelestialSkyOverlay />

        <form onSubmit={handleLogin} className={`w-full max-w-sm p-8 relative z-10 ${glassIridescentCard}`}>
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#281E76]/70 backdrop-blur-xl border border-[#C3A9E0]/45 shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),0_10px_25px_rgba(14,10,48,0.6)] flex items-center justify-center overflow-hidden">
            <img
              src="/painggyi-logo.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<span class="text-3xl">🌙</span>';
              }}
            />
          </div>
          <h1 className="text-2xl font-black text-center tracking-wide bg-gradient-to-r from-[#F5F0DC] via-[#C3A9E0] to-[#4C9AB2] bg-clip-text text-transparent mb-1">
            Paing Gyi Admin
          </h1>
          <p className="text-center text-[10px] text-[#C3A9E0] tracking-widest uppercase font-bold mb-6">
            ✦ Celestial Dreams Control ✦
          </p>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={`w-full mb-4 px-4 py-3.5 text-sm font-semibold ${glassInput}`}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full mb-6 px-4 py-3.5 text-sm font-semibold ${glassInput}`}
          />
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl font-black text-sm tracking-wider uppercase text-white bg-gradient-to-r from-[#4C9AB2] via-[#413C8F] to-[#C3A9E0] hover:opacity-95 border border-[#C3A9E0]/50 shadow-[0_12px_30px_rgba(76,154,178,0.4),inset_0_1px_1px_rgba(255,255,255,0.5)] transition-all active:scale-[0.99]"
          >
            Log In
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#191252] text-white font-sans flex flex-col lg:flex-row h-screen overflow-hidden relative selection:bg-[#C3A9E0]/40">
      <CelestialSkyOverlay />

      <div className={`hidden lg:flex w-68 flex-col m-4 shrink-0 z-20 relative overflow-hidden ${glassCard}`}>
        <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gradient-to-br from-[#C3A9E0]/30 to-[#4C9AB2]/25 blur-2xl" />

        <div className="p-7 flex items-center justify-center border-b border-[#C3A9E0]/15">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-[#281E76]/70 backdrop-blur-xl border border-[#C3A9E0]/45 flex items-center justify-center mb-3 shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),0_12px_25px_rgba(14,10,48,0.55)] overflow-hidden">
              <img
                src="/painggyi-logo.jpg"
                alt="Logo"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<span class="text-2xl">🌙</span>';
                }}
              />
            </div>
            <h1 className="font-black text-sm tracking-widest uppercase bg-gradient-to-r from-[#F5F0DC] to-[#C3A9E0] bg-clip-text text-transparent">
              Paing Gyi
            </h1>
            <span className="mt-1 px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-widest uppercase bg-[#281E76]/70 border border-[#C3A9E0]/30 text-[#C3A9E0]">
              ✦ Celestial Admin
            </span>
          </div>
        </div>

        <div className="flex-1 px-4 py-5 space-y-2 overflow-y-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'dashboard' ? activeNavTab : inactiveNavTab
            }`}
          >
            Dashboard
          </button>

          <button
            onClick={() => { setActiveTab('orders'); setOrderPage(1); }}
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'orders' ? activeNavTab : inactiveNavTab
            }`}
          >
            <span>Orders</span>
            {stats.pendingOrders > 0 && (
              <span className="bg-[#C3A9E0] text-[#191252] font-black text-[10px] px-2 py-0.5 rounded-full">
                {stats.pendingOrders}
              </span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab('wallet'); setWalletPage(1); }}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'wallet' ? activeNavTab : inactiveNavTab
            }`}
          >
            Wallet Topups
          </button>

          <button
            onClick={() => { setActiveTab('users'); setUserPage(1); }}
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'users' ? activeNavTab : inactiveNavTab
            }`}
          >
            <span>Users</span>
            <span className="bg-[#281E76]/70 border border-[#C3A9E0]/30 text-[#C3A9E0] text-[10px] px-2 py-0.5 rounded-full">
              {usersList.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('mapping')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'mapping' ? activeNavTab : inactiveNavTab
            }`}
          >
            Edit Prices &amp; Bulk
          </button>

          <button
            onClick={() => setActiveTab('calculator')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'calculator' ? activeNavTab : inactiveNavTab
            }`}
          >
            Profit Calculator
          </button>

          <button
            onClick={() => setActiveTab('announcements')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'announcements' ? activeNavTab : inactiveNavTab
            }`}
          >
            Broadcast
          </button>

          <button
            onClick={() => { setActiveTab('jcplay'); fetchJcplayData(); }}
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'jcplay' ? activeNavTab : inactiveNavTab
            }`}
          >
            <span>🎟️ JCPlay Auto</span>
            <span className="bg-[#4C9AB2]/30 border border-[#4C9AB2]/50 text-[#8ee3fc] text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
              LIVE
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('fzr'); fetchFzrCatalog(); }}
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'fzr' ? activeNavTab : inactiveNavTab
            }`}
          >
            <span>⚡ FazerCards Auto</span>
            <span className="bg-[#4C9AB2]/30 border border-[#4C9AB2]/50 text-[#8ee3fc] text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
              ADMIN
            </span>
          </button>
        </div>

        <div className="p-4 mt-auto border-t border-[#C3A9E0]/15">
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center justify-center gap-2.5 px-5 py-3 bg-[#281E76]/60 hover:bg-rose-500/30 border border-[#C3A9E0]/25 hover:border-rose-400/40 rounded-2xl text-sm font-bold text-[#C3A9E0] hover:text-white transition-all"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        <div className="h-20 flex items-center justify-between px-5 lg:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="text-xl lg:text-2xl font-black capitalize tracking-tight bg-gradient-to-r from-[#F5F0DC] via-white to-[#C3A9E0] bg-clip-text text-transparent">
              {activeTab === 'mapping'
                ? 'Edit Game Prices & Bulk'
                : activeTab === 'announcements'
                ? 'Broadcast Message'
                : activeTab === 'calculator'
                ? 'Profit Calculator'
                : activeTab === 'jcplay'
                ? 'JCPlay Auto Control'
                : activeTab === 'fzr'
                ? 'FazerCards Auto Top-up (Admin)'
                : activeTab}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-gradient-to-br from-[#4C9AB2]/60 to-[#C3A9E0]/60 backdrop-blur-xl rounded-full flex items-center justify-center border border-[#C3A9E0]/50">
              <span className="text-white font-black text-xs">AD</span>
            </div>
            <button onClick={() => setIsLoggedIn(false)} className="lg:hidden px-3 py-2 rounded-xl bg-[#413C8F]/60 border border-[#C3A9E0]/30 text-xs font-bold text-[#C3A9E0]">
              Exit
            </button>
          </div>
        </div>

        <div className="lg:hidden px-4 pb-3 flex gap-2 overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'orders', label: `Orders (${stats.pendingOrders})` },
            { id: 'wallet', label: 'Wallet' },
            { id: 'users', label: `Users (${usersList.length})` },
            { id: 'mapping', label: 'Prices & Bulk' },
            { id: 'calculator', label: 'Calculator' },
            { id: 'announcements', label: 'Broadcast' },
            { id: 'jcplay', label: 'JCPlay Auto' },
            { id: 'fzr', label: 'FazerCards Auto' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                if (tab.id === 'jcplay') fetchJcplayData();
                if (tab.id === 'fzr') fetchFzrCatalog();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? activeNavTab
                  : 'bg-[#413C8F]/45 text-[#C3A9E0]/75 border border-[#C3A9E0]/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-4 lg:px-8 pb-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className={`p-6 relative overflow-hidden ${glassIridescentCard}`}>
                  <h3 className="text-[#C3A9E0] text-xs font-bold uppercase tracking-wider mb-1">Today&apos;s Sales</h3>
                  <p className="text-3xl font-black text-white tracking-tight">
                    {stats.todaySales.toLocaleString()} <span className="text-sm font-semibold text-[#C3A9E0]">Ks</span>
                  </p>
                </div>

                <div className={`p-6 relative overflow-hidden ${glassCard}`}>
                  <h3 className="text-[#C3A9E0]/75 text-xs font-bold uppercase tracking-wider mb-1">This Month</h3>
                  <p className="text-3xl font-black text-white">
                    {stats.monthSales.toLocaleString()} <span className="text-sm text-[#C3A9E0]/70 font-medium">Ks</span>
                  </p>
                </div>

                <div className={`p-6 relative overflow-hidden ${glassCard}`}>
                  <h3 className="text-[#C3A9E0]/75 text-xs font-bold uppercase tracking-wider mb-1">Pending Orders</h3>
                  <p className="text-3xl font-black text-amber-300">
                    {stats.pendingOrders}
                  </p>
                </div>

                <div className={`p-6 relative overflow-hidden ${glassCard}`}>
                  <h3 className="text-[#C3A9E0]/75 text-xs font-bold uppercase tracking-wider mb-1">Wallet Topups</h3>
                  <p className="text-3xl font-black text-white">
                    {stats.totalWalletAmount.toLocaleString()} <span className="text-sm text-[#C3A9E0]/70 font-medium">Ks</span>
                  </p>
                </div>
              </div>

              <div className={`p-6 lg:p-8 mt-6 ${glassCard}`}>
                <h3 className="font-black text-white tracking-wide mb-6">Business Analytics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className={`p-6 ${glassSubCard}`}>
                    <h4 className="text-xs font-bold text-[#C3A9E0]/75 mb-2 uppercase">Completion Rate</h4>
                    <p className="text-4xl font-black text-[#8ee3fc]">{stats.completionRate}%</p>
                    <p className="text-xs text-[#C3A9E0]/60 mt-3">Done: {stats.doneOrdersCount} / Total: {stats.totalOrdersCount}</p>
                  </div>
                  <div className={`p-6 ${glassSubCard}`}>
                    <h4 className="text-xs font-bold text-[#C3A9E0]/75 mb-2 uppercase">Top Selling Game</h4>
                    <p className="text-2xl font-black text-[#F5F0DC] capitalize">{stats.topGame}</p>
                  </div>
                  <div className={`p-6 ${glassSubCard}`}>
                    <h4 className="text-xs font-bold text-[#C3A9E0]/75 mb-2 uppercase">All-Time Revenue</h4>
                    <p className="text-3xl font-black text-[#4C9AB2]">{stats.totalSales.toLocaleString()} <span className="text-sm text-[#C3A9E0]">Ks</span></p>
                  </div>
                  <div className={`p-6 ${glassSubCard}`}>
                    <h4 className="text-xs font-bold text-[#C3A9E0]/75 mb-2 uppercase">Registered Users</h4>
                    <p className="text-4xl font-black text-[#C3A9E0]">{usersList.length}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className={`p-6 min-h-full flex flex-col ${glassCard}`}>
              <div className="flex flex-col xl:flex-row gap-4 mb-6 items-center justify-between">
                <div className="flex items-center gap-3 w-full xl:w-auto flex-wrap">
                  <h3 className="font-black text-white shrink-0">Recent Transactions</h3>
                  <button onClick={fetchOrders} className="text-xs bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white px-4 py-2 rounded-xl font-bold">🔄 Refresh</button>
                  <button onClick={() => downloadCSV(filteredOrders, 'orders_export.csv')} className="text-xs bg-[#4C9AB2]/25 border border-[#4C9AB2]/50 text-[#9ce8ff] px-4 py-2 rounded-xl font-bold">Export CSV</button>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto">
                  <input
                    type="text"
                    placeholder="Search Email, ID or Item..."
                    value={orderSearch}
                    onChange={(e) => { setOrderSearch(e.target.value); setOrderPage(1); }}
                    className={`px-4 py-2.5 text-sm w-full sm:w-64 ${glassInput}`}
                  />
                  <select
                    value={orderStatusFilter}
                    onChange={(e) => { setOrderStatusFilter(e.target.value); setOrderPage(1); }}
                    className={`px-4 py-2.5 text-sm w-full sm:w-auto ${glassInput}`}
                  >
                    <option value="all" className="bg-[#191252]">All Status</option>
                    <option value="pending" className="bg-[#191252]">Pending</option>
                    <option value="approved" className="bg-[#191252]">Approved (Bot)</option>
                    <option value="done" className="bg-[#191252]">Done</option>
                    <option value="success" className="bg-[#191252]">Success (Bot)</option>
                    <option value="refunded" className="bg-[#191252]">Refunded</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                {paginatedOrders.map((order) => (
                  <div key={order.id} className={`flex flex-col md:flex-row md:items-center justify-between p-5 ${glassSubCard}`}>
                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                      <img src={getGameLogo(order.game_name)} alt={order.game_name} className="w-12 h-12 rounded-2xl object-cover shrink-0" />
                      <div>
                        <h4 className="font-bold text-white text-sm">{order.item_name}</h4>
                        <p className="text-xs text-[#C3A9E0]/80 mt-1">
                          <span className="text-[#8ee3fc] font-bold">{order.user_email || 'Guest User'}</span> &bull; ID: {order.player_id} {order.zone_id ? `| Zone: ${order.zone_id}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col md:items-end gap-1 mb-4 md:mb-0">
                      <span className="font-black text-[#F5F0DC]">{order.price.toLocaleString()} Ks</span>
                      <span className="text-[10px] font-bold text-[#C3A9E0]/65 uppercase">{order.payment_method}</span>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="px-3 py-1 bg-[#281E76] border border-[#C3A9E0]/30 text-xs font-bold rounded-lg uppercase">{order.status}</span>
                      {order.slip_url && (
                        <a href={order.slip_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#281E76]/70 border border-[#C3A9E0]/30 rounded-xl">🖼️</a>
                      )}
                      {order.status === 'pending' && (
                        <>
                          <button onClick={() => approveOrderForBot(order)} className="px-3 py-2 bg-gradient-to-r from-[#4C9AB2] to-[#C3A9E0] text-[#191252] rounded-xl text-xs font-black">🤖 Auto Fill</button>
                          <button onClick={() => markAsDone(order.id)} className="p-2 bg-emerald-500/25 border border-emerald-400/40 rounded-xl">✔️</button>
                        </>
                      )}
                      {order.status !== 'refunded' && (
                        <button onClick={() => refundOrder(order)} className="p-2 bg-amber-400/15 border border-amber-300/35 rounded-xl">🔙</button>
                      )}
                      <button onClick={() => deleteOrder(order.id)} className="p-2 bg-rose-500/20 border border-rose-400/35 rounded-xl">🗑️</button>
                    </div>
                  </div>
                ))}
              </div>

              {totalOrderPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button onClick={() => setOrderPage((p) => Math.max(1, p - 1))} disabled={orderPage === 1} className="px-4 py-2 rounded-xl bg-[#281E76]/70 text-white font-bold text-sm disabled:opacity-35">Prev</button>
                  <span className="text-sm font-bold text-[#C3A9E0]">Page {orderPage} of {totalOrderPages}</span>
                  <button onClick={() => setOrderPage((p) => Math.min(totalOrderPages, p + 1))} disabled={orderPage === totalOrderPages} className="px-4 py-2 rounded-xl bg-[#281E76]/70 text-white font-bold text-sm disabled:opacity-35">Next</button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'wallet' && (
            <div className={`p-6 min-h-full flex flex-col ${glassCard}`}>
              <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-black text-white">Wallet Top-up Requests</h3>
                  <button onClick={fetchWalletTopups} className="text-xs bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white px-4 py-2 rounded-xl font-bold">🔄 Refresh</button>
                  <button onClick={() => downloadCSV(filteredWalletTopups, 'wallet_export.csv')} className="text-xs bg-[#4C9AB2]/25 border border-[#4C9AB2]/50 text-[#9ce8ff] px-4 py-2 rounded-xl font-bold">Export CSV</button>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Search Email..."
                    value={walletSearch}
                    onChange={(e) => { setWalletSearch(e.target.value); setWalletPage(1); }}
                    className={`px-4 py-2.5 text-sm ${glassInput}`}
                  />
                  <select
                    value={walletStatusFilter}
                    onChange={(e) => { setWalletStatusFilter(e.target.value); setWalletPage(1); }}
                    className={`px-4 py-2.5 text-sm ${glassInput}`}
                  >
                    <option value="all" className="bg-[#191252]">All Status</option>
                    <option value="pending" className="bg-[#191252]">Pending</option>
                    <option value="done" className="bg-[#191252]">Approved</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                {paginatedWallet.map((topup) => (
                  <div key={topup.id} className={`flex flex-col md:flex-row md:items-center justify-between p-5 ${glassSubCard}`}>
                    <div>
                      <h4 className="font-bold text-white text-sm">{topup.email}</h4>
                      <p className="text-xs text-[#C3A9E0]/65 mt-1">{new Date(topup.created_at).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-black text-[#F5F0DC]">{Number(topup.amount).toLocaleString()} Ks</span>
                      {topup.slip_url && (
                        <a href={topup.slip_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#281E76]/70 border border-[#C3A9E0]/30 rounded-xl">🖼️</a>
                      )}
                      {topup.status === 'pending' && (
                        <button onClick={() => approveWalletTopup(topup.id, topup.email, topup.amount)} className="p-2 bg-[#4C9AB2]/35 border border-[#4C9AB2]/55 rounded-xl">✔️</button>
                      )}
                      <button onClick={() => deleteWalletTopup(topup.id)} className="p-2 bg-rose-500/20 border border-rose-400/35 rounded-xl">🗑️</button>
                    </div>
                  </div>
                ))}
              </div>

              {totalWalletPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button onClick={() => setWalletPage((p) => Math.max(1, p - 1))} disabled={walletPage === 1} className="px-4 py-2 rounded-xl bg-[#281E76]/70 text-white font-bold text-sm disabled:opacity-35">Prev</button>
                  <span className="text-sm font-bold text-[#C3A9E0]">Page {walletPage} of {totalWalletPages}</span>
                  <button onClick={() => setWalletPage((p) => Math.min(totalWalletPages, p + 1))} disabled={walletPage === totalWalletPages} className="px-4 py-2 rounded-xl bg-[#281E76]/70 text-white font-bold text-sm disabled:opacity-35">Next</button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'users' && (
            <div className={`p-6 min-h-full flex flex-col ${glassCard}`}>
              <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between">
                <div>
                  <h3 className="font-black text-white text-lg">Registered Users</h3>
                  <p className="text-xs text-[#C3A9E0]/70 mt-1">Total: {filteredUsers.length} Accounts</p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Search User Email..."
                    value={userSearch}
                    onChange={(e) => { setUserSearch(e.target.value); setUserPage(1); }}
                    className={`px-4 py-2.5 text-sm ${glassInput}`}
                  />
                  <button onClick={fetchUsers} className="text-xs bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white px-4 py-2.5 rounded-xl font-bold">🔄 Refresh</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 content-start">
                {paginatedUsers.map((user, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 ${glassSubCard}`}>
                    <span className="font-bold text-white text-sm truncate">{user.email}</span>
                    <span className="font-black text-[#8ee3fc]">{Number(user.balance).toLocaleString()} Ks</span>
                  </div>
                ))}
              </div>

              {totalUserPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button onClick={() => setUserPage((p) => Math.max(1, p - 1))} disabled={userPage === 1} className="px-4 py-2 rounded-xl bg-[#281E76]/70 text-white font-bold text-sm disabled:opacity-35">Prev</button>
                  <span className="text-sm font-bold text-[#C3A9E0]">Page {userPage} of {totalUserPages}</span>
                  <button onClick={() => setUserPage((p) => Math.min(totalUserPages, p + 1))} disabled={userPage === totalUserPages} className="px-4 py-2 rounded-xl bg-[#281E76]/70 text-white font-bold text-sm disabled:opacity-35">Next</button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'mapping' && (
            <div className={`p-6 md:p-8 min-h-full ${glassCard}`}>
              <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-black text-white">Price Management &amp; Daily Auto Sync</h2>
                  <p className="text-xs text-[#C3A9E0]/75 mt-1">
                    FazerCards မှ Item အားလုံးကို Topup Games / Gift Card &amp; Voucher / VPN သီးသန့်ခွဲ၍ Import + Save လုပ်ခြင်း
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={importAllFzrItems}
                    disabled={isImportingAllFzr || isSyncingFzrPrices}
                    className="px-5 py-3 rounded-xl font-black text-xs bg-emerald-500/25 hover:bg-emerald-500/35 text-emerald-200 border border-emerald-400/55 shadow-lg"
                  >
                    {isImportingAllFzr ? 'Importing All FZR...' : '📥 Import All FazerCards Items'}
                  </button>
                  <button
                    onClick={syncLiveFzrPricesNow}
                    disabled={isSyncingFzrPrices || isImportingAllFzr}
                    className="px-5 py-3 rounded-xl font-black text-xs bg-[#281E76] hover:bg-[#413C8F] text-[#8ee3fc] border border-[#4C9AB2]/55"
                  >
                    {isSyncingFzrPrices ? 'Syncing Live FZR...' : '🔄 Sync Live FZR Prices Now'}
                  </button>
                  <button
                    onClick={handleSavePrices}
                    disabled={isSaving}
                    className="px-6 py-3 rounded-xl font-black text-sm bg-gradient-to-r from-[#4C9AB2] to-[#C3A9E0] text-[#191252] border border-white/45"
                  >
                    {isSaving ? 'Saving...' : 'Save All Changes'}
                  </button>
                </div>
              </div>

              {priceSyncNotice && (
                <div className="bg-[#4C9AB2]/20 border border-[#4C9AB2]/55 text-[#9ce8ff] p-4 rounded-2xl text-xs font-bold text-center mb-6">
                  {priceSyncNotice}
                </div>
              )}

              {priceSyncDebug && (
                <div className="bg-amber-500/20 border border-amber-400/55 text-amber-100 p-4 rounded-2xl text-xs font-mono break-all mb-6">
                  {priceSyncDebug}
                </div>
              )}

              {saveSuccess && (
                <div className="bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 p-4 rounded-2xl text-sm font-bold text-center mb-6">
                  ✅ Prices &amp; Category Groups (Games / Vouchers / VPN) saved successfully!
                </div>
              )}

              <div className={`p-6 mb-6 flex flex-col md:flex-row gap-6 items-end ${glassIridescentCard}`}>
                <div className="flex-1 w-full">
                  <label className="block text-xs font-bold text-[#C3A9E0] uppercase mb-2">Exchange Rate (USD to MMK)</label>
                  <input
                    type="number"
                    value={bulkRate}
                    onChange={(e) => setBulkRate(Number(e.target.value))}
                    className={`w-full px-4 py-3 font-black ${glassInput}`}
                  />
                </div>
                <div className="flex-1 w-full">
                  <label className="block text-xs font-bold text-[#C3A9E0] uppercase mb-2">Profit Margin (%)</label>
                  <input
                    type="number"
                    value={bulkMargin}
                    onChange={(e) => setBulkMargin(Number(e.target.value))}
                    className={`w-full px-4 py-3 font-black ${glassInput}`}
                  />
                </div>
                <button
                  onClick={applyBulkPricing}
                  className="bg-[#281E76]/80 hover:bg-[#413C8F] border border-[#C3A9E0]/45 text-white px-8 py-3.5 rounded-xl font-black text-sm"
                >
                  ✨ Auto Calculate All
                </button>
              </div>

              {fzrAllOffersCache.length > 0 && (
                <div className={`p-5 mb-6 space-y-3 ${glassSubCard}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xs font-black uppercase text-[#8ee3fc]">
                        📋 FazerCards Live USD Price List ({fzrAllOffersCache.length} Offers)
                      </h3>
                      <p className="text-[11px] text-[#C3A9E0]/75">
                        FazerCards ထဲက ယနေ့ USD ဈေးအမှန်များကို ဒီမှာ တိုက်ရိုက်စစ်နိုင်ပါတယ်
                      </p>
                    </div>
                    <select
                      value={fzrInspectCategory}
                      onChange={(e) => setFzrInspectCategory(e.target.value)}
                      className={`px-3.5 py-2 text-xs font-bold ${glassInput}`}
                    >
                      {uniqueFzrCategories.map(([cid, cname]) => (
                        <option key={cid} value={cid} className="bg-[#191252]">
                          {cname} ({cid})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 max-h-56 overflow-y-auto pr-1">
                    {fzrAllOffersCache
                      .filter((o) => String(o.category_id) === String(fzrInspectCategory))
                      .map((o, idx) => (
                        <div
                          key={`${o.offer_id}-${idx}`}
                          className="p-2.5 rounded-xl bg-[#191252]/75 border border-[#C3A9E0]/20 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="truncate">
                            <p className="font-bold text-white truncate">{o.title}</p>
                            <p className="text-[10px] text-[#C3A9E0]/60 truncate">{o.offer_id}</p>
                          </div>
                          <span className="font-black text-emerald-300 shrink-0">${Number(o.usd).toFixed(4)}</span>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              <div className="mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: `All (${Object.keys(gamePrices).length})` },
                    {
                      id: 'game',
                      label: `🎮 Topup Games (${Object.keys(gamePrices).filter((k) => getGroupForCategory(k) === 'game').length})`,
                    },
                    {
                      id: 'voucher',
                      label: `💳 Gift Card & Voucher (${Object.keys(gamePrices).filter((k) => getGroupForCategory(k) === 'voucher').length})`,
                    },
                    {
                      id: 'vpn',
                      label: `🛡️ VPN & Apps (${Object.keys(gamePrices).filter((k) => getGroupForCategory(k) === 'vpn').length})`,
                    },
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setPriceGroupFilter(pill.id as any)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all ${
                        priceGroupFilter === pill.id
                          ? activeNavTab
                          : 'bg-[#281E76]/60 text-[#C3A9E0]/80 border border-[#C3A9E0]/20 hover:text-white'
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
                  className={`px-4 py-2 text-xs w-full lg:w-72 ${glassInput}`}
                />
              </div>

              <div className="space-y-4">
                {filteredPriceEntries.map(([categoryKey, items]) => {
                  const catAliases = CATEGORY_ALIASES[categoryKey] || [categoryKey.toLowerCase()];
                  const categoryFzrOffers = fzrAllOffersCache.filter((o) =>
                    catAliases.includes(String(o.category_id).toLowerCase())
                  );
                  const currentGroup = getGroupForCategory(categoryKey);

                  return (
                    <div key={categoryKey} className={`overflow-hidden ${glassSubCard}`}>
                      <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-5">
                        <button
                          type="button"
                          onClick={() => setExpandedCategory(expandedCategory === categoryKey ? null : categoryKey)}
                          className="text-left flex-1"
                        >
                          <h3 className="text-white font-bold text-sm uppercase">
                            {categoryNames[categoryKey] || formatCategoryDisplayName(categoryKey)}
                          </h3>
                          <p className="text-[10px] text-[#C3A9E0]/60 font-mono">{categoryKey}</p>
                        </button>

                        <div className="flex items-center gap-3">
                          <select
                            value={currentGroup}
                            onChange={(e) =>
                              setCategoryGroups((prev) => ({
                                ...prev,
                                [categoryKey]: e.target.value as CategoryGroup,
                              }))
                            }
                            className={`px-3 py-1.5 text-[11px] font-bold ${glassInput}`}
                          >
                            <option value="game" className="bg-[#191252]">🎮 Topup Games</option>
                            <option value="voucher" className="bg-[#191252]">💳 Gift Card &amp; Voucher</option>
                            <option value="vpn" className="bg-[#191252]">🛡️ VPN &amp; Apps</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => setExpandedCategory(expandedCategory === categoryKey ? null : categoryKey)}
                            className="text-xs font-bold text-[#C3A9E0] px-2.5 py-1.5 rounded-lg bg-[#191252]/60 border border-[#C3A9E0]/20"
                          >
                            {items.length} items {expandedCategory === categoryKey ? '▲' : '▼'}
                          </button>
                        </div>
                      </div>

                      {expandedCategory === categoryKey && (
                        <div className="p-6 border-t border-[#C3A9E0]/15 bg-[#191252]/45">
                          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
                            {(items as any[]).map((item) => {
                              const itemKey = `${categoryKey}::${item.id}`;
                              const isLive = !!liveSyncedKeys[itemKey] || item.bonus === 'FZR Auto';
                              return (
                                <div key={item.id} className="p-4 rounded-2xl border border-[#C3A9E0]/20 bg-[#281E76]/55">
                                  <div className="flex items-center justify-between gap-2 mb-3">
                                    <h3 className="text-white/95 font-bold text-xs uppercase truncate">{item.name}</h3>
                                    {isLive ? (
                                      <span className="shrink-0 text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                                        ● LIVE FZR
                                      </span>
                                    ) : (
                                      <span className="shrink-0 text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#191252]/80 text-[#C3A9E0]/70 border border-[#C3A9E0]/25">
                                        MANUAL
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex gap-3">
                                    <input
                                      type="text"
                                      placeholder="Base USD"
                                      value={item.base_usd || ''}
                                      onChange={(e) => handlePriceChange(categoryKey as keyof typeof gamePrices, item.id, e.target.value, 'base_usd')}
                                      className={`w-full py-2 px-3 text-sm font-bold ${glassInput}`}
                                    />
                                    <input
                                      type="text"
                                      value={item.price || ''}
                                      onChange={(e) => handlePriceChange(categoryKey as keyof typeof gamePrices, item.id, e.target.value, 'price')}
                                      className={`w-full py-2 px-3 text-[#8ee3fc] text-sm font-black ${glassInput}`}
                                    />
                                  </div>
                                  {categoryFzrOffers.length > 0 && (
                                    <select
                                      value={manualFzrOfferLinks[itemKey] || ''}
                                      onChange={(e) => handleLinkFzrOfferToItem(categoryKey, item.id, e.target.value)}
                                      className={`mt-2.5 w-full py-1.5 px-2.5 text-[11px] font-semibold ${glassInput}`}
                                    >
                                      <option value="" className="bg-[#191252]">
                                        {isLive ? '✓ Auto-matched FZR Offer' : 'Link FZR Offer manually...'}
                                      </option>
                                      {categoryFzrOffers.map((fo, i) => {
                                        const val = `${String(fo.category_id).toLowerCase()}::${String(fo.offer_id).toLowerCase()}`;
                                        return (
                                          <option key={`${val}-${i}`} value={val} className="bg-[#191252]">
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
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'calculator' && (
            <div className={`p-6 md:p-8 min-h-full ${glassCard}`}>
              <div className="max-w-3xl mx-auto mt-4">
                <h3 className="text-2xl font-black text-white text-center mb-8">Profit &amp; Pricing Calculator</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className={`space-y-5 p-6 ${glassSubCard}`}>
                    <div>
                      <label className="block text-xs font-bold text-[#C3A9E0] uppercase mb-2">Exchange Rate (Ks)</label>
                      <input type="number" value={calcRate} onChange={(e) => setCalcRate(Number(e.target.value))} className={`w-full px-4 py-3 text-lg font-black ${glassInput}`} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#C3A9E0] uppercase mb-2">Base Cost in USD ($)</label>
                      <input type="number" value={calcUsd} onChange={(e) => setCalcUsd(e.target.value)} className={`w-full px-4 py-3 text-lg font-black ${glassInput}`} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#C3A9E0] uppercase mb-2">Selling Price in MMK (Ks)</label>
                      <input type="number" value={calcSell} onChange={(e) => setCalcSell(e.target.value)} className={`w-full px-4 py-3 text-lg font-black ${glassInput}`} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 justify-center">
                    {(() => {
                      const costMmk = Number(calcUsd) * calcRate;
                      const profit = Number(calcSell) - costMmk;
                      return (
                        <>
                          <div className={`p-6 ${glassSubCard}`}>
                            <p className="text-xs font-bold text-[#9ce8ff] uppercase mb-1">Base Cost (အရင်း)</p>
                            <p className="text-2xl font-black text-white">{costMmk > 0 ? costMmk.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} Ks</p>
                          </div>
                          <div className={`p-6 ${glassSubCard}`}>
                            <p className="text-xs font-bold text-emerald-300 uppercase mb-1">Net Profit (အမြတ်ငွေ)</p>
                            <p className="text-3xl font-black text-emerald-300">{profit !== 0 ? profit.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} Ks</p>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'announcements' && (
            <div className={`p-6 md:p-8 min-h-full ${glassCard}`}>
              <form onSubmit={handleSendAnnouncement} className={`max-w-2xl mx-auto space-y-5 p-6 ${glassSubCard}`}>
                <h3 className="text-xl font-black text-white">Send Broadcast Message</h3>
                <input
                  type="text"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="Message Title"
                  className={`w-full px-4 py-3 text-sm font-bold ${glassInput}`}
                  required
                />
                <div className="flex gap-3">
                  <button type="button" onClick={() => setAnnType('promo')} className={`flex-1 py-3 rounded-xl border text-xs font-black ${annType === 'promo' ? 'bg-amber-400/20 border-amber-300 text-amber-200' : 'border-[#C3A9E0]/20 text-[#C3A9E0]'}`}>
                    🎁 Promotion
                  </button>
                  <button type="button" onClick={() => setAnnType('system')} className={`flex-1 py-3 rounded-xl border text-xs font-black ${annType === 'system' ? 'bg-[#4C9AB2]/25 border-[#4C9AB2] text-[#9ce8ff]' : 'border-[#C3A9E0]/20 text-[#C3A9E0]'}`}>
                    ℹ️ System Update
                  </button>
                </div>
                <textarea
                  value={annMessage}
                  onChange={(e) => setAnnMessage(e.target.value)}
                  placeholder="Detailed Message..."
                  rows={5}
                  className={`w-full px-4 py-3 text-sm ${glassInput}`}
                  required
                />
                <button type="submit" disabled={isSendingAnn} className="w-full py-4 rounded-xl font-black text-sm uppercase bg-gradient-to-r from-[#4C9AB2] via-[#413C8F] to-[#C3A9E0] text-white">
                  {isSendingAnn ? 'Sending...' : 'Send Broadcast Now'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'jcplay' && (
            <div className={`p-6 md:p-8 min-h-full space-y-6 ${glassCard}`}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#C3A9E0]/20 pb-5">
                <div>
                  <h2 className="text-2xl font-black text-white">JCPlay Balance, Live Prices &amp; Code</h2>
                  <p className="text-xs text-[#C3A9E0]/75 mt-1">
                    JCPlay USD လက်ကျန်စစ်ခြင်း၊ Live ဈေးနှုန်းတွက်ခြင်းနှင့် Direct Code ထုတ်ယူခြင်း
                  </p>
                </div>
                <button
                  onClick={() => fetchJcplayData()}
                  disabled={jcLoadingPrices}
                  className="px-5 py-2.5 rounded-xl font-black text-xs bg-gradient-to-r from-[#4C9AB2] to-[#C3A9E0] text-[#191252] border border-white/40 shadow-lg"
                >
                  {jcLoadingPrices ? 'Refreshing...' : '🔄 Refresh Balance & Prices'}
                </button>
              </div>

              {jcStatusMsg && (
                <div className="p-3.5 rounded-2xl bg-[#191252]/80 border border-[#4C9AB2]/45 text-xs font-bold text-[#8ee3fc]">
                  {jcStatusMsg}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-5 ${glassIridescentCard}`}>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C3A9E0]">JCPlay Balance (USD)</p>
                  <p className="text-3xl font-black text-white mt-1">
                    {jcBalanceUsd !== null ? `$${jcBalanceUsd.toFixed(3)}` : '---'}
                  </p>
                </div>
                <div className={`p-5 ${glassSubCard}`}>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C3A9E0] mb-1.5">
                    Rate (MMK / USD)
                  </label>
                  <input
                    type="number"
                    value={jcRateMmk}
                    onChange={(e) => setJcRateMmk(Number(e.target.value) || 4500)}
                    className={`w-full px-3.5 py-2 text-sm font-black ${glassInput}`}
                  />
                </div>
                <div className={`p-5 ${glassSubCard}`}>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C3A9E0] mb-1.5">
                    Profit Margin (%)
                  </label>
                  <input
                    type="number"
                    value={jcProfitPct}
                    onChange={(e) => setJcProfitPct(Number(e.target.value) || 0)}
                    className={`w-full px-3.5 py-2 text-sm font-black ${glassInput}`}
                  />
                </div>
              </div>

              <div className={`p-5 space-y-4 ${glassSubCard}`}>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C3A9E0] mb-1.5">
                    JCPlay Product Code
                  </label>
                  <select
                    value={jcSelectedProduct}
                    onChange={(e) => {
                      setJcSelectedProduct(e.target.value);
                      fetchJcplayData(e.target.value);
                    }}
                    className={`w-full px-4 py-2.5 text-xs font-bold ${glassInput}`}
                  >
                    <option value="smileonecode" className="bg-[#191252]">smileonecode (Smile One Code)</option>
                    <option value="smilecoinbr" className="bg-[#191252]">smilecoinbr (Smile Coin BR)</option>
                    <option value="smilecoinph" className="bg-[#191252]">smilecoinph (Smile Coin PH)</option>
                    <option value="smilecoinru" className="bg-[#191252]">smilecoinru (Smile Coin RU)</option>
                    <option value="hokbr" className="bg-[#191252]">hokbr (Honor of Kings BR)</option>
                    <option value="pubgmobileph" className="bg-[#191252]">pubgmobileph (PUBG Mobile PH)</option>
                  </select>
                </div>

                {jcLoadingPrices ? (
                  <div className="text-center py-8 text-xs font-bold text-[#8ee3fc]">Loading live JCPlay items...</div>
                ) : jcProducts.length === 0 ? (
                  <div className="text-center py-8 text-xs text-[#C3A9E0]/65">
                    Item မတွေ့ပါ — Refresh နှိပ်၍ စစ်ဆေးပါ။
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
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
                          className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                            isPicked
                              ? 'bg-[#4C9AB2]/30 border-[#8ee3fc]'
                              : 'bg-[#191252]/65 border-[#C3A9E0]/20 hover:border-[#C3A9E0]/50'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <span className="text-xs font-black text-white">{p.spu}</span>
                            <span className="text-[10px] font-bold text-[#8ee3fc]">${costUsd.toFixed(3)}</span>
                          </div>
                          <div className="mt-2 pt-2 border-t border-[#C3A9E0]/15 flex justify-between text-[11px]">
                            <span className="text-[#C3A9E0]/75">Sell: <strong className="text-[#F5F0DC]">{sellMmk.toLocaleString()} Ks</strong></span>
                            <span className="text-emerald-300 font-bold">+{profitMmk.toLocaleString()} Ks</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <form onSubmit={handleJcplayDirectOrder} className={`p-5 space-y-4 ${glassSubCard}`}>
                  <h3 className="text-sm font-black text-white">🎟️ Direct Code ထုတ်ယူရန်</h3>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#C3A9E0] mb-1">Package</label>
                    <select
                      value={jcSelectedPkgId}
                      onChange={(e) => setJcSelectedPkgId(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-xs font-bold ${glassInput}`}
                    >
                      {jcProducts.map((p: any) => (
                        <option key={p.id} value={String(p.id)} className="bg-[#191252]">
                          {p.spu} (${Number(p.price || 0).toFixed(3)})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#C3A9E0] mb-1">Note / Account Info</label>
                    <input
                      type="text"
                      value={jcAccountInfo}
                      onChange={(e) => setJcAccountInfo(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-xs font-bold ${glassInput}`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={jcOrdering || !jcSelectedPkgId}
                    className="w-full py-3 rounded-xl font-black text-xs uppercase bg-gradient-to-r from-[#4C9AB2] via-[#413C8F] to-[#C3A9E0] text-white border border-white/40"
                  >
                    {jcOrdering ? 'Buying & Generating Code...' : 'Buy Now & Get Code'}
                  </button>

                  {jcIssuedCodes.length > 0 && (
                    <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/45 space-y-2">
                      <p className="text-[10px] font-black uppercase text-emerald-200">Issued Voucher Code:</p>
                      {jcIssuedCodes.map((code, i) => (
                        <div key={i} className="p-2.5 rounded-xl bg-[#191252]/80 font-mono text-xs font-black text-[#F5F0DC] select-all break-all">
                          {code}
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => navigator.clipboard.writeText(jcIssuedCodes.join('\n'))}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500/30 text-emerald-100 text-[11px] font-black"
                      >
                        Copy Code
                      </button>
                      {jcLastOrderId && (
                        <p className="text-[10px] text-[#C3A9E0]">JCPlay Order ID: {jcLastOrderId}</p>
                      )}
                    </div>
                  )}
                </form>

                <div className={`p-5 space-y-4 ${glassSubCard}`}>
                  <h3 className="text-sm font-black text-white">🔍 JCPlay Order Status စစ်ရန်</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="JCPlay Order ID ထည့်ပါ"
                      value={jcQueryOrderId}
                      onChange={(e) => setJcQueryOrderId(e.target.value)}
                      className={`flex-1 px-3.5 py-2.5 text-xs font-bold ${glassInput}`}
                    />
                    <button
                      type="button"
                      onClick={handleJcplayQueryOrder}
                      className="px-4 py-2.5 rounded-xl bg-[#4C9AB2]/35 border border-[#4C9AB2]/60 text-white text-xs font-black"
                    >
                      Query
                    </button>
                  </div>
                  {jcQueryResult && (
                    <pre className="p-3.5 rounded-2xl bg-[#191252]/80 border border-[#C3A9E0]/20 text-[10px] text-[#8ee3fc] overflow-x-auto max-h-60">
                      {JSON.stringify(jcQueryResult, null, 2)}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fzr' && (
            <div className={`p-6 md:p-8 min-h-full space-y-6 ${glassCard}`}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#C3A9E0]/20 pb-5">
                <div>
                  <h2 className="text-2xl font-black text-white">FazerCards Auto Top-up (Admin)</h2>
                  <p className="text-xs text-[#C3A9E0]/75 mt-1">
                    FZR USD လက်ကျန်စစ်ခြင်း၊ Category/Offer ဆွဲယူခြင်း၊ Auto Order တင်ခြင်းနှင့် Status စစ်ခြင်း
                  </p>
                </div>
                <button
                  onClick={fetchFzrCatalog}
                  disabled={fzrLoadingCatalog}
                  className="px-5 py-2.5 rounded-xl font-black text-xs bg-gradient-to-r from-[#4C9AB2] to-[#C3A9E0] text-[#191252] border border-white/40 shadow-lg"
                >
                  {fzrLoadingCatalog ? 'Loading...' : '🔄 Refresh Balance & Catalog'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-5 ${glassIridescentCard}`}>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C3A9E0]">FazerCards Balance (USD)</p>
                  <p className="text-3xl font-black text-white mt-1">
                    {fzrBalanceUsd !== null ? `$${fzrBalanceUsd.toFixed(3)}` : '---'}
                  </p>
                </div>
                <div className={`p-5 flex flex-col justify-center ${glassSubCard}`}>
                  <p className="text-xs font-bold text-[#8ee3fc]">Endpoint Status</p>
                  <p className="text-[11px] text-[#C3A9E0]/80 mt-1">
                    {fzrBalanceUsd !== null
                      ? 'USD balance loaded from FazerCards API.'
                      : 'Refresh နှိပ်ပါ — Balance endpoint မရှိပါက category_id / offer_id ကို ကိုယ်တိုင်ရိုက်ထည့်ပြီး Order တင်နိုင်ပါသည်။'}
                  </p>
                </div>
              </div>

              {fzrStatusMsg && (
                <div className="p-3.5 rounded-2xl bg-[#191252]/80 border border-[#4C9AB2]/45 text-xs font-bold text-[#8ee3fc]">
                  {fzrStatusMsg}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <form onSubmit={handleFzrAutoOrder} className={`p-5 space-y-4 ${glassSubCard}`}>
                  <h3 className="text-sm font-black text-white">⚡ Admin Auto Top-up Order</h3>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#C3A9E0] mb-1">category_id</label>
                    {fzrCategories.length > 0 ? (
                      <select
                        value={fzrCategoryId}
                        onChange={(e) => {
                          setFzrCategoryId(e.target.value);
                          fetchFzrOffers(e.target.value);
                        }}
                        className={`w-full px-3.5 py-2.5 text-xs font-bold ${glassInput}`}
                      >
                        {fzrCategories.map((c: any, idx: number) => {
                          const cid = String(c.category_id || c.id || idx);
                          return (
                            <option key={cid} value={cid} className="bg-[#191252]">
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
                        className={`w-full px-3.5 py-2.5 text-xs font-bold ${glassInput}`}
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#C3A9E0] mb-1">offer_id</label>
                    {fzrOffers.length > 0 ? (
                      <select
                        value={fzrOfferId}
                        onChange={(e) => setFzrOfferId(e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-xs font-bold ${glassInput}`}
                      >
                        {fzrOffers.map((o: any, idx: number) => {
                          const oid = String(o.offer_id || o.id || idx);
                          return (
                            <option key={oid} value={oid} className="bg-[#191252]">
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
                        className={`w-full px-3.5 py-2.5 text-xs font-bold ${glassInput}`}
                      />
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#C3A9E0] mb-1">additionalProp1 (ID)</label>
                      <input
                        type="text"
                        placeholder="Player ID"
                        value={fzrField1}
                        onChange={(e) => setFzrField1(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-bold ${glassInput}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#C3A9E0] mb-1">additionalProp2 (Zone)</label>
                      <input
                        type="text"
                        placeholder="Server / Zone"
                        value={fzrField2}
                        onChange={(e) => setFzrField2(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-bold ${glassInput}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#C3A9E0] mb-1">additionalProp3</label>
                      <input
                        type="text"
                        placeholder="Optional"
                        value={fzrField3}
                        onChange={(e) => setFzrField3(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-bold ${glassInput}`}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={fzrOrdering}
                    className="w-full py-3 rounded-xl font-black text-xs uppercase bg-gradient-to-r from-[#4C9AB2] via-[#413C8F] to-[#C3A9E0] text-white border border-white/40"
                  >
                    {fzrOrdering ? 'Submitting Order...' : 'Submit Auto Top-up Order'}
                  </button>

                  {fzrOrderResult && (
                    <pre className="p-3.5 rounded-2xl bg-[#191252]/80 border border-[#C3A9E0]/20 text-[10px] text-[#8ee3fc] overflow-x-auto max-h-60">
                      {JSON.stringify(fzrOrderResult, null, 2)}
                    </pre>
                  )}
                </form>

                <div className={`p-5 space-y-4 ${glassSubCard}`}>
                  <h3 className="text-sm font-black text-white">🔍 FazerCards Order Status စစ်ရန်</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Order ID ထည့်ပါ"
                      value={fzrQueryOrderId}
                      onChange={(e) => setFzrQueryOrderId(e.target.value)}
                      className={`flex-1 px-3.5 py-2.5 text-xs font-bold ${glassInput}`}
                    />
                    <button
                      type="button"
                      onClick={handleFzrQueryOrder}
                      className="px-4 py-2.5 rounded-xl bg-[#4C9AB2]/35 border border-[#4C9AB2]/60 text-white text-xs font-black"
                    >
                      Query
                    </button>
                  </div>
                  {fzrQueryResult && (
                    <pre className="p-3.5 rounded-2xl bg-[#191252]/80 border border-[#C3A9E0]/20 text-[10px] text-[#8ee3fc] overflow-x-auto max-h-60">
                      {JSON.stringify(fzrQueryResult, null, 2)}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}