'use client';

import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { savePricesToDb } from './actions/supabase';

const supabaseUrl = 'https://admin.painggyishop.cyou/api/supabase';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlamZoc3V3YWptemlrbXVkbWNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA4NzUsImV4cCI6MjEwMzMzNjg3NX0.x3EVXbqCmrq0yiGlKI6GrWadKWU9TuXKs5F3w8uJNQA';
const supabase = createClient(supabaseUrl, supabaseKey);

// ==========================================
// ✨ Celestial Dreams Starry Sky Component ✨
// Palette: #281E76 | #413C8F | #C3A9E0 | #4C9AB2
// ==========================================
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
      {/* Ambient Nebula Glows (#C3A9E0 & #4C9AB2) */}
      <div className="absolute -top-28 -left-24 w-[460px] h-[460px] rounded-full bg-[#C3A9E0]/25 blur-[135px]" />
      <div className="absolute top-[25%] right-[-10%] w-[480px] h-[480px] rounded-full bg-[#4C9AB2]/25 blur-[140px]" />
      <div className="absolute bottom-[-12%] left-[20%] w-[460px] h-[460px] rounded-full bg-[#413C8F]/60 blur-[130px]" />

      {/* Subtle Floating Crescent Moon */}
      <div className="absolute top-12 right-8 md:right-16 opacity-20 animate-float-moon">
        <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
          <path
            d="M68 14C46.5 14 29 31.5 29 53C29 74.5 46.5 92 68 92C75.5 92 82.5 89.8 88.5 86C73 84.5 61 71.4 61 55.5C61 39.6 73 26.5 88.5 25C82.5 18.2 75.5 14 68 14Z"
            fill="#F5F0DC"
          />
        </svg>
      </div>

      {/* Twinkling Small Star Dots */}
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

      {/* 4-Point Celestial Sparkles (✦) */}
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

      {/* Falling / Shooting Stars (ကြယ်ကြွေ Animation) */}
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

// ==========================================
// 🌟 FazerCards ၏ Wholesale Base USD ဈေးနှုန်းများ (အတိအကျ) 🌟
// ==========================================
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

// ==========================================
// ✨ Celestial Dreams 3D Glassmorphism Tokens ✨
// Palette: #281E76 | #413C8F | #C3A9E0 | #4C9AB2
// ==========================================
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

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'wallet' | 'users' | 'mapping' | 'calculator' | 'announcements'>('dashboard'); 
  
  const [orders, setOrders] = useState<any[]>([]);
  const [walletTopups, setWalletTopups] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [gamePrices, setGamePrices] = useState(initialGamePrices);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // 🌟 Auto Bulk Pricing States 🌟
  const [bulkRate, setBulkRate] = useState(4460);
  const [bulkMargin, setBulkMargin] = useState(10); 
  
  // 🌟 Profit Calculator States 🌟
  const [calcRate, setCalcRate] = useState(4460);
  const [calcUsd, setCalcUsd] = useState('');
  const [calcSell, setCalcSell] = useState('');

  // Search, Filter & Pagination States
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

  const fetchRealPrices = async () => {
    try {
      const { data } = await supabase.from('game_prices').select('*');
      if (data && data.length > 0) {
        const updatedPrices = JSON.parse(JSON.stringify(initialGamePrices));
        data.forEach((dbItem: any) => {
          if (updatedPrices[dbItem.category]) {
            const index = updatedPrices[dbItem.category].findIndex((i: any) => i.id === dbItem.id);
            if (index !== -1) {
              updatedPrices[dbItem.category][index].price = dbItem.price;
              if (dbItem.base_usd && dbItem.base_usd > 0) {
                updatedPrices[dbItem.category][index].base_usd = dbItem.base_usd;
              }
            }
          }
        });
        setGamePrices(updatedPrices);
      }
    } catch (err) {
      console.log("Fetch Error:", err);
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

        let popularGame = "N/A", maxSells = 0;
        Object.entries(gameCounts).forEach(([name, count]) => {
          if (count > maxSells) { maxSells = count; popularGame = name; }
        });

        const rate = data.length > 0 ? Math.round((dCount / data.length) * 100) : 0;
        setStats(prev => ({ ...prev, todaySales: tSales, monthSales: mSales, totalSales: allSales, pendingOrders: pCount, topGame: popularGame, completionRate: rate, doneOrdersCount: dCount, totalOrdersCount: data.length }));
      }
    } catch (err) {
      console.log("Order Fetch Error:", err);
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
      console.log("Wallet Fetch Error:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await supabase.from('users_wallet').select('*').order('balance', { ascending: false });
      if (data) setUsersList(data);
    } catch (err) {
      console.log("Users Fetch Error:", err);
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

  // 🌟 API လမ်းကြောင်း '/api/autofill' 🌟
  const approveOrderForBot = async (order: any) => {
    try {
      await supabase.from('orders').update({ status: 'approved' }).eq('id', order.id);
      fetchOrders();
      alert("⏳ Bot သို့ အော်ဒါပို့နေပါသည်... ကျေးဇူးပြု၍ ခေတ္တစောင့်ပါ။");
      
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
        alert("✅ " + result.message);
      } else {
        alert("❌ Bot Error: " + result.message);
        await supabase.from('orders').update({ status: 'pending' }).eq('id', order.id);
      }
      fetchOrders(); 
    } catch (err: any) {
      alert("Error triggering bot: " + err.message);
      await supabase.from('orders').update({ status: 'pending' }).eq('id', order.id);
      fetchOrders();
    }
  };

  const markAsDone = async (id: string) => {
    await supabase.from('orders').update({ status: 'done' }).eq('id', id);
    fetchOrders();
  };

  const deleteOrder = async (id: string) => {
    if (window.confirm("သေချာပြီလား? အော်ဒါကို ဖျက်ပစ်ပါမည်။")) {
      await supabase.from('orders').delete().eq('id', id);
      fetchOrders();
    }
  };

  const refundOrder = async (order: any) => {
    if (!order.user_email) return alert("ဒီအော်ဒါက Email မပါတဲ့အတွက် Wallet ထဲ ငွေပြန်အမ်းလို့ မရပါ။");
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
        alert("✅ ငွေပြန်အမ်းခြင်း (Refund) အောင်မြင်ပါသည်!");
        fetchOrders(); fetchUsers();
      } catch (err: any) { alert("Error refunding: " + err.message); }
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
      alert("✅ Wallet သို့ ငွေဖြည့်သွင်းခြင်း အောင်မြင်ပါသည်!");
    } catch (err: any) { alert("Error approving wallet: " + err.message); }
  };

  const deleteWalletTopup = async (id: string) => {
    if (window.confirm("သေချာပြီလား? ငွေဖြည့်မှတ်တမ်းကို ဖျက်ပစ်ပါမည်။")) {
      await supabase.from('wallet_history').delete().eq('id', id);
      fetchWalletTopups();
    }
  };

  const downloadCSV = (data: any[], filename: string) => {
    if (data.length === 0) return alert("ထုတ်ယူစရာ ဒေတာမရှိပါ။");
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

  const handleSavePrices = async () => {
    setIsSaving(true);
    const allItems: any[] = [];
    Object.entries(gamePrices).forEach(([cat, items]) => {
      (items as any[]).forEach(item => {
        allItems.push({ id: item.id, category: cat, name: item.name, bonus: item.bonus, price: Number(item.price) || 0, base_usd: Number(item.base_usd) || 0 });
      });
    });
    try {
      const result = await savePricesToDb(allItems);
      if (!result.success) throw new Error(result.error);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error: any) {
      alert("Error saving: " + error.message);
    } finally { setIsSaving(false); }
  };

  const handlePriceChange = (category: keyof typeof gamePrices, id: string, newPrice: string, field: 'price' | 'base_usd') => {
    let sanitizedPrice = newPrice.replace(/[^0-9.]/g, ''); 
    
    if (sanitizedPrice.length > 1 && sanitizedPrice.startsWith('0') && !sanitizedPrice.startsWith('0.')) {
      sanitizedPrice = sanitizedPrice.replace(/^0+/, '');
    }

    setGamePrices(prev => ({ 
      ...prev, 
      [category]: prev[category].map(item => item.id === id ? { ...item, [field]: sanitizedPrice } : item) 
    }));
  };

  const handleSendAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annMessage) return alert("ခေါင်းစဉ်နှင့် စာသား ထည့်ပါ။");
    setIsSendingAnn(true);
    try {
      const { error } = await supabase.from('announcements').insert([{ title: annTitle, message: annMessage, type: annType }]);
      if (error) throw error;
      alert("✅ ကြေငြာချက် ပေးပို့ပြီးပါပြီ!");
      setAnnTitle(''); setAnnMessage('');
    } catch (err: any) { alert("Error: " + err.message); } finally { setIsSendingAnn(false); }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'painggyi123') setIsLoggedIn(true);
    else alert("Invalid login!");
  };

  const categoryNames: Record<string, string> = { 
    mobile_legends_global: 'Mobile Legends (Global)', mobile_legends_brazil: 'Mobile Legends (BR)', pubg_mobile_manual: 'PUBG UC', telegram: 'Telegram Premium', genshin_impact_global: 'Genshin Impact (Global)',
    magic_chess_gogo_global: 'Magic Chess Go Go', ucPack: 'UC Packs', heartopia: 'Heartopia', eafc_mobile_id: 'EAFC Mobile (ID)', eafc_mobile_my: 'EAFC Mobile (MY)',
    genshin_impact_login: 'Genshin Impact (Login)', capcut: 'CapCut', discord_global: 'Discord (Global)', app_store_itunes_us: 'App Store & iTunes (US)', netflix_us: 'Netflix (US)',
    roblox_global: 'Roblox (Global)', roblox_id: 'Roblox (ID)', roblox_robux_us: 'Roblox Robux (US)', minecraft_minecoins: 'Minecraft (Minecoins)', smileCoin: 'Smile Coin', aniimo: 'Aniimo',
    spotify: 'Spotify Premium', jumpjump: 'Jump Jump VPN', expressvpn: 'Express VPN'
  };

  // ==========================================
  // ✨ CELESTIAL DREAMS LOGIN SCREEN ✨
  // ==========================================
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

  // ==========================================
  // ✨ CELESTIAL DREAMS MAIN ADMIN PANEL ✨
  // ==========================================
  return (
    <main className="min-h-screen bg-[#191252] text-white font-sans flex flex-col lg:flex-row h-screen overflow-hidden relative selection:bg-[#C3A9E0]/40">
      
      {/* 🌟 Animated Shooting Stars, Twinkling Sky & Crescent Moon 🌟 */}
      <CelestialSkyOverlay />

      {/* DESKTOP CELESTIAL 3D GLASS SIDEBAR */}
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
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
            Dashboard
          </button>
          
          <button
            onClick={() => { setActiveTab('orders'); setOrderPage(1); }}
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'orders' ? activeNavTab : inactiveNavTab
            }`}
          >
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              Orders
            </div>
            {stats.pendingOrders > 0 && (
              <span className="bg-[#C3A9E0] text-[#191252] font-black text-[10px] px-2 py-0.5 rounded-full shadow-[0_0_12px_rgba(195,169,224,0.7)]">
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
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
            Wallet Topups
          </button>

          <button
            onClick={() => { setActiveTab('users'); setUserPage(1); }}
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'users' ? activeNavTab : inactiveNavTab
            }`}
          >
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
              Users
            </div>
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
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
            Edit Prices &amp; Bulk
          </button>

          <button
            onClick={() => setActiveTab('calculator')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'calculator' ? activeNavTab : inactiveNavTab
            }`}
          >
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
            Profit Calculator
          </button>

          <button
            onClick={() => setActiveTab('announcements')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeTab === 'announcements' ? activeNavTab : inactiveNavTab
            }`}
          >
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
            Broadcast
          </button>
        </div>

        <div className="p-4 mt-auto border-t border-[#C3A9E0]/15">
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center justify-center gap-2.5 px-5 py-3 bg-[#281E76]/60 hover:bg-rose-500/30 border border-[#C3A9E0]/25 hover:border-rose-400/40 rounded-2xl text-sm font-bold text-[#C3A9E0] hover:text-white transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            Logout
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        
        {/* TOP HEADER */}
        <div className="h-20 flex items-center justify-between px-5 lg:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <div className="lg:hidden w-10 h-10 rounded-xl bg-[#281E76]/70 border border-[#C3A9E0]/40 flex items-center justify-center overflow-hidden">
              <img src="/painggyi-logo.jpg" alt="Logo" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.innerHTML = '<span>🌙</span>'; }} />
            </div>
            <div>
              <h2 className="text-xl lg:text-2xl font-black capitalize tracking-tight bg-gradient-to-r from-[#F5F0DC] via-white to-[#C3A9E0] bg-clip-text text-transparent">
                {activeTab === 'mapping' ? 'Edit Game Prices & Bulk' : activeTab === 'announcements' ? 'Broadcast Message' : activeTab === 'calculator' ? 'Profit Calculator' : activeTab}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="w-10 h-10 bg-[#413C8F]/50 backdrop-blur-xl border border-[#C3A9E0]/30 rounded-full flex items-center justify-center text-[#C3A9E0] hover:text-white hover:border-[#C3A9E0]/60 transition-all relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
              {stats.pendingOrders > 0 && <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#4C9AB2] shadow-[0_0_8px_#4C9AB2]" />}
            </button>
            <div className="h-10 w-10 bg-gradient-to-br from-[#4C9AB2]/60 to-[#C3A9E0]/60 backdrop-blur-xl rounded-full flex items-center justify-center border border-[#C3A9E0]/50 shadow-[0_4px_15px_rgba(76,154,178,0.35)]">
              <span className="text-white font-black text-xs">AD</span>
            </div>
            <button onClick={() => setIsLoggedIn(false)} className="lg:hidden px-3 py-2 rounded-xl bg-[#413C8F]/60 border border-[#C3A9E0]/30 text-xs font-bold text-[#C3A9E0]">
              Exit
            </button>
          </div>
        </div>

        {/* MOBILE GLASS NAVIGATION BAR */}
        <div className="lg:hidden px-4 pb-3 flex gap-2 overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'orders', label: `Orders (${stats.pendingOrders})` },
            { id: 'wallet', label: 'Wallet' },
            { id: 'users', label: `Users (${usersList.length})` },
            { id: 'mapping', label: 'Prices & Bulk' },
            { id: 'calculator', label: 'Calculator' },
            { id: 'announcements', label: 'Broadcast' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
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
          
          {/* ================= TAB 1: DASHBOARD ================= */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className={`p-6 relative overflow-hidden ${glassIridescentCard}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#281E76]/60 border border-[#C3A9E0]/45 flex items-center justify-center text-lg text-[#F5F0DC]">
                      ✦
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase bg-[#4C9AB2]/35 border border-[#4C9AB2]/60 text-white">
                      LIVE
                    </span>
                  </div>
                  <h3 className="text-[#C3A9E0] text-xs font-bold uppercase tracking-wider mb-1">Today&apos;s Sales</h3>
                  <p className="text-3xl font-black text-white tracking-tight">
                    {stats.todaySales.toLocaleString()} <span className="text-sm font-semibold text-[#C3A9E0]">Ks</span>
                  </p>
                </div>

                <div className={`p-6 relative overflow-hidden ${glassCard}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#281E76]/65 border border-[#C3A9E0]/25 flex items-center justify-center text-[#C3A9E0] text-lg">
                      📅
                    </div>
                  </div>
                  <h3 className="text-[#C3A9E0]/75 text-xs font-bold uppercase tracking-wider mb-1">This Month</h3>
                  <p className="text-3xl font-black text-white">
                    {stats.monthSales.toLocaleString()} <span className="text-sm text-[#C3A9E0]/70 font-medium">Ks</span>
                  </p>
                </div>

                <div className={`p-6 relative overflow-hidden ${glassCard}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-300/35 flex items-center justify-center text-amber-300 text-lg">
                      ⏳
                    </div>
                  </div>
                  <h3 className="text-[#C3A9E0]/75 text-xs font-bold uppercase tracking-wider mb-1">Pending Orders</h3>
                  <p className="text-3xl font-black text-amber-300 drop-shadow-[0_0_15px_rgba(251,191,36,0.4)]">
                    {stats.pendingOrders}
                  </p>
                </div>

                <div className={`p-6 relative overflow-hidden ${glassCard}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#4C9AB2]/25 border border-[#4C9AB2]/45 flex items-center justify-center text-[#8ee3fc] text-lg">
                      💳
                    </div>
                  </div>
                  <h3 className="text-[#C3A9E0]/75 text-xs font-bold uppercase tracking-wider mb-1">Wallet Topups</h3>
                  <p className="text-3xl font-black text-white">
                    {stats.totalWalletAmount.toLocaleString()} <span className="text-sm text-[#C3A9E0]/70 font-medium">Ks</span>
                  </p>
                </div>
              </div>

              {/* Business Analytics Panel */}
              <div className={`p-6 lg:p-8 mt-6 ${glassCard}`}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-black text-white tracking-wide flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#4C9AB2] shadow-[0_0_10px_#4C9AB2]" />
                    Business Analytics
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C3A9E0]/60">Real-time Metrics</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className={`p-6 flex flex-col justify-center ${glassSubCard}`}>
                    <h4 className="text-xs font-bold text-[#C3A9E0]/75 mb-2 uppercase tracking-wider">Completion Rate</h4>
                    <p className="text-4xl font-black bg-gradient-to-r from-[#C3A9E0] to-[#4C9AB2] bg-clip-text text-transparent">
                      {stats.completionRate}%
                    </p>
                    <p className="text-xs text-[#C3A9E0]/60 mt-3 font-medium">
                      Done: {stats.doneOrdersCount} / Total: {stats.totalOrdersCount}
                    </p>
                  </div>

                  <div className={`p-6 flex flex-col justify-center items-center text-center ${glassSubCard}`}>
                    <h4 className="text-xs font-bold text-[#C3A9E0]/75 mb-2 uppercase tracking-wider">Top Selling Game</h4>
                    <p className="text-2xl font-black text-[#F5F0DC] capitalize">{stats.topGame}</p>
                  </div>

                  <div className={`p-6 flex flex-col justify-center ${glassSubCard}`}>
                    <h4 className="text-xs font-bold text-[#C3A9E0]/75 mb-2 uppercase tracking-wider">All-Time Revenue</h4>
                    <p className="text-3xl font-black text-[#4C9AB2] drop-shadow-[0_0_15px_rgba(76,154,178,0.4)] mb-1">
                      {stats.totalSales.toLocaleString()} <span className="text-sm font-medium text-[#C3A9E0]">Ks</span>
                    </p>
                  </div>

                  <div className={`p-6 flex flex-col justify-center ${glassSubCard}`}>
                    <h4 className="text-xs font-bold text-[#C3A9E0]/75 uppercase tracking-wider mb-2">Registered Users</h4>
                    <p className="text-4xl font-black text-[#C3A9E0] mb-1">{usersList.length}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: ORDERS ================= */}
          {activeTab === 'orders' && (
            <div className={`p-6 min-h-full flex flex-col ${glassCard}`}>
              <div className="flex flex-col xl:flex-row gap-4 mb-6 items-center justify-between">
                <div className="flex items-center gap-3 w-full xl:w-auto flex-wrap">
                  <h3 className="font-black text-white shrink-0">Recent Transactions</h3>
                  <button onClick={fetchOrders} className="text-xs bg-[#281E76]/70 hover:bg-[#413C8F] border border-[#C3A9E0]/30 text-white px-4 py-2 rounded-xl font-bold transition-all">
                    🔄 Refresh
                  </button>
                  <button onClick={() => downloadCSV(filteredOrders, 'orders_export.csv')} className="text-xs bg-[#4C9AB2]/25 hover:bg-[#4C9AB2]/40 border border-[#4C9AB2]/50 text-[#9ce8ff] px-4 py-2 rounded-xl font-bold flex items-center gap-1 transition-all">
                    Export CSV
                  </button>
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
                    <option value="all" className="bg-[#191252] text-white">All Status</option>
                    <option value="pending" className="bg-[#191252] text-white">Pending</option>
                    <option value="approved" className="bg-[#191252] text-white">Approved (Bot)</option>
                    <option value="done" className="bg-[#191252] text-white">Done</option>
                    <option value="success" className="bg-[#191252] text-white">Success (Bot)</option>
                    <option value="refunded" className="bg-[#191252] text-white">Refunded</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                {paginatedOrders.map((order) => (
                  <div key={order.id} className={`flex flex-col md:flex-row md:items-center justify-between p-5 hover:border-[#C3A9E0]/45 hover:bg-[#413C8F]/50 transition-all ${glassSubCard}`}>
                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                      <div className="w-12 h-12 rounded-2xl bg-[#191252]/70 border border-[#C3A9E0]/30 flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          src={getGameLogo(order.game_name)}
                          alt={order.game_name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement!.innerHTML = `<span class="text-[#C3A9E0] font-black text-xs uppercase">${(order.game_name || 'UNK').substring(0, 3)}</span>`;
                          }}
                        />
                      </div>
                      <div className="truncate pr-4">
                        <h4 className="font-bold text-white text-sm truncate">{order.item_name}</h4>
                        <p className="text-xs text-[#C3A9E0]/80 mt-1 font-medium truncate">
                          <span className="text-[#8ee3fc] font-bold">{order.user_email || 'Guest User'}</span> &bull; ID: {order.player_id} {order.zone_id ? `| Zone: ${order.zone_id}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col md:items-end gap-1 mb-4 md:mb-0 shrink-0">
                      <span className={`font-black ${order.status === 'refunded' ? 'text-white/40 line-through' : 'text-[#F5F0DC]'}`}>
                        {order.price.toLocaleString()} Ks
                      </span>
                      <span className="text-[10px] font-bold text-[#C3A9E0]/65 uppercase tracking-wider">{order.payment_method}</span>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                      {order.status === 'pending' && (
                        <span className="px-3 py-1 bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold rounded-lg uppercase">
                          Pending
                        </span>
                      )}
                      {order.status === 'approved' && (
                        <span className="px-3 py-1 bg-[#4C9AB2]/25 border border-[#4C9AB2]/50 text-[#9ce8ff] text-xs font-bold rounded-lg uppercase">
                          Approved (Bot)
                        </span>
                      )}
                      {(order.status === 'done' || order.status === 'success') && (
                        <span className="px-3 py-1 bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 text-xs font-bold rounded-lg uppercase">
                          Success
                        </span>
                      )}
                      {order.status === 'refunded' && (
                        <span className="px-3 py-1 bg-white/10 border border-white/20 text-white/60 text-xs font-bold rounded-lg uppercase">
                          Refunded
                        </span>
                      )}

                      {order.slip_url && (
                        <a href={order.slip_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white rounded-xl hover:bg-[#413C8F] transition-all" title="View Screenshot">
                          🖼️
                        </a>
                      )}

                      {order.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => approveOrderForBot(order)}
                            className="px-3 py-2 bg-gradient-to-r from-[#4C9AB2] to-[#C3A9E0] hover:opacity-95 border border-white/40 text-[#191252] rounded-xl shadow-[0_6px_20px_rgba(76,154,178,0.4)] text-xs font-black transition-all"
                            title="Approve for Bot Auto Topup"
                          >
                            🤖 Auto Fill
                          </button>
                          <button
                            onClick={() => markAsDone(order.id)}
                            className="p-2 bg-emerald-500/25 hover:bg-emerald-500/40 border border-emerald-400/40 text-emerald-200 rounded-xl transition-all"
                            title="Mark as Done (Manual)"
                          >
                            ✔️
                          </button>
                        </div>
                      )}

                      {order.status !== 'refunded' && (
                        <button onClick={() => refundOrder(order)} className="p-2 bg-amber-400/15 hover:bg-amber-400/30 border border-amber-300/35 text-amber-200 rounded-xl transition-all" title="Refund to Wallet">
                          🔙
                        </button>
                      )}
                      <button onClick={() => deleteOrder(order.id)} className="p-2 bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/35 text-rose-200 rounded-xl transition-all" title="Delete">
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
                {paginatedOrders.length === 0 && <div className="text-center text-[#C3A9E0]/55 font-bold py-10">No orders found</div>}
              </div>

              {totalOrderPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button onClick={() => setOrderPage((p) => Math.max(1, p - 1))} disabled={orderPage === 1} className="px-4 py-2 rounded-xl bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white font-bold text-sm disabled:opacity-35">
                    Prev
                  </button>
                  <span className="text-sm font-bold text-[#C3A9E0]">Page {orderPage} of {totalOrderPages}</span>
                  <button onClick={() => setOrderPage((p) => Math.min(totalOrderPages, p + 1))} disabled={orderPage === totalOrderPages} className="px-4 py-2 rounded-xl bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white font-bold text-sm disabled:opacity-35">
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 3: WALLET TOPUPS ================= */}
          {activeTab === 'wallet' && (
            <div className={`p-6 min-h-full flex flex-col ${glassCard}`}>
              <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between">
                <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
                  <h3 className="font-black text-white shrink-0">Wallet Top-up Requests</h3>
                  <button onClick={fetchWalletTopups} className="text-xs bg-[#281E76]/70 hover:bg-[#413C8F] border border-[#C3A9E0]/30 text-white px-4 py-2 rounded-xl font-bold shrink-0">
                    🔄 Refresh
                  </button>
                  <button onClick={() => downloadCSV(filteredWalletTopups, 'wallet_export.csv')} className="text-xs bg-[#4C9AB2]/25 hover:bg-[#4C9AB2]/40 border border-[#4C9AB2]/50 text-[#9ce8ff] px-4 py-2 rounded-xl font-bold shrink-0">
                    Export CSV
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                  <input
                    type="text"
                    placeholder="Search Email..."
                    value={walletSearch}
                    onChange={(e) => { setWalletSearch(e.target.value); setWalletPage(1); }}
                    className={`px-4 py-2.5 text-sm w-full sm:w-64 ${glassInput}`}
                  />
                  <select
                    value={walletStatusFilter}
                    onChange={(e) => { setWalletStatusFilter(e.target.value); setWalletPage(1); }}
                    className={`px-4 py-2.5 text-sm w-full sm:w-auto ${glassInput}`}
                  >
                    <option value="all" className="bg-[#191252] text-white">All Status</option>
                    <option value="pending" className="bg-[#191252] text-white">Pending</option>
                    <option value="done" className="bg-[#191252] text-white">Approved</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                {paginatedWallet.map((topup) => (
                  <div key={topup.id} className={`flex flex-col md:flex-row md:items-center justify-between p-5 hover:border-[#C3A9E0]/45 transition-all ${glassSubCard}`}>
                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                      <div className="w-12 h-12 rounded-2xl bg-[#4C9AB2]/25 border border-[#4C9AB2]/45 flex items-center justify-center text-[#9ce8ff]">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">{topup.email}</h4>
                        <p className="text-xs text-[#C3A9E0]/65 mt-1 font-medium">{new Date(topup.created_at).toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex flex-col md:items-end gap-1 mb-4 md:mb-0">
                      <span className="font-black text-[#F5F0DC]">{Number(topup.amount).toLocaleString()} Ks</span>
                      <span className="text-[10px] font-bold text-[#C3A9E0]/65 uppercase tracking-wider">{topup.type || 'N/A'}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {topup.status === 'pending' ? (
                        <span className="px-3 py-1 bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold rounded-lg uppercase">Pending</span>
                      ) : (
                        <span className="px-3 py-1 bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 text-xs font-bold rounded-lg uppercase">Approved</span>
                      )}
                      {topup.slip_url && (
                        <a href={topup.slip_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white rounded-xl hover:bg-[#413C8F]" title="View Screenshot">
                          🖼️
                        </a>
                      )}
                      {topup.status === 'pending' && (
                        <button onClick={() => approveWalletTopup(topup.id, topup.email, topup.amount)} className="p-2 bg-[#4C9AB2]/35 hover:bg-[#4C9AB2]/55 border border-[#4C9AB2]/55 text-white rounded-xl" title="Approve">
                          ✔️
                        </button>
                      )}
                      <button onClick={() => deleteWalletTopup(topup.id)} className="p-2 bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/35 text-rose-200 rounded-xl" title="Delete">
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {totalWalletPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button onClick={() => setWalletPage((p) => Math.max(1, p - 1))} disabled={walletPage === 1} className="px-4 py-2 rounded-xl bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white font-bold text-sm disabled:opacity-35">
                    Prev
                  </button>
                  <span className="text-sm font-bold text-[#C3A9E0]">Page {walletPage} of {totalWalletPages}</span>
                  <button onClick={() => setWalletPage((p) => Math.min(totalWalletPages, p + 1))} disabled={walletPage === totalWalletPages} className="px-4 py-2 rounded-xl bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white font-bold text-sm disabled:opacity-35">
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 4: USERS LIST ================= */}
          {activeTab === 'users' && (
            <div className={`p-6 min-h-full flex flex-col ${glassCard}`}>
              <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between">
                <div>
                  <h3 className="font-black text-white text-lg">Registered Users</h3>
                  <p className="text-xs text-[#C3A9E0]/70 mt-1 font-medium">Total: {filteredUsers.length} Accounts</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <input
                    type="text"
                    placeholder="Search User Email..."
                    value={userSearch}
                    onChange={(e) => { setUserSearch(e.target.value); setUserPage(1); }}
                    className={`px-4 py-2.5 text-sm w-full md:w-64 ${glassInput}`}
                  />
                  <button onClick={fetchUsers} className="text-xs bg-[#281E76]/70 hover:bg-[#413C8F] border border-[#C3A9E0]/30 text-white px-4 py-2.5 rounded-xl font-bold shrink-0">
                    🔄 Refresh
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 content-start">
                {paginatedUsers.map((user, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 hover:border-[#C3A9E0]/45 transition-all ${glassSubCard}`}>
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-xl bg-[#C3A9E0]/20 border border-[#C3A9E0]/35 flex items-center justify-center text-[#C3A9E0] shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                      </div>
                      <div className="truncate">
                        <h4 className="font-bold text-white text-sm truncate">{user.email}</h4>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block font-black text-[#8ee3fc]">{Number(user.balance).toLocaleString()} Ks</span>
                      <span className="text-[9px] font-bold text-[#C3A9E0]/60 uppercase tracking-wider">Balance</span>
                    </div>
                  </div>
                ))}
              </div>

              {totalUserPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button onClick={() => setUserPage((p) => Math.max(1, p - 1))} disabled={userPage === 1} className="px-4 py-2 rounded-xl bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white font-bold text-sm disabled:opacity-35">
                    Prev
                  </button>
                  <span className="text-sm font-bold text-[#C3A9E0]">Page {userPage} of {totalUserPages}</span>
                  <button onClick={() => setUserPage((p) => Math.min(totalUserPages, p + 1))} disabled={userPage === totalUserPages} className="px-4 py-2 rounded-xl bg-[#281E76]/70 border border-[#C3A9E0]/30 text-white font-bold text-sm disabled:opacity-35">
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 5: MAPPING (EDIT PRICES & BULK UPDATE) ================= */}
          {activeTab === 'mapping' && (
            <div className={`p-6 md:p-8 min-h-full ${glassCard}`}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-black text-white">Price Management</h2>
                <button
                  onClick={handleSavePrices}
                  disabled={isSaving}
                  className={`px-6 py-3 rounded-xl font-black text-sm transition-all ${
                    isSaving
                      ? 'bg-white/10 text-white/40 border border-white/15'
                      : 'bg-gradient-to-r from-[#4C9AB2] to-[#C3A9E0] hover:opacity-95 text-[#191252] border border-white/45 shadow-[0_10px_25px_rgba(76,154,178,0.4)]'
                  }`}
                >
                  {isSaving ? 'Saving...' : 'Save All Changes'}
                </button>
              </div>

              {saveSuccess && (
                <div className="bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 p-4 rounded-2xl text-sm font-bold text-center mb-6 backdrop-blur-xl">
                  ✅ Prices saved successfully!
                </div>
              )}

              {/* 🌟 Bulk Price Auto Updater Section 🌟 */}
              <div className={`p-6 mb-8 flex flex-col md:flex-row gap-6 items-end ${glassIridescentCard}`}>
                <div className="flex-1 w-full">
                  <label className="block text-xs font-bold text-[#C3A9E0] uppercase tracking-wider mb-2">Exchange Rate (USD to MMK)</label>
                  <input
                    type="number"
                    value={bulkRate}
                    onChange={(e) => setBulkRate(Number(e.target.value))}
                    className={`w-full px-4 py-3 font-black text-white ${glassInput}`}
                  />
                </div>
                <div className="flex-1 w-full">
                  <label className="block text-xs font-bold text-[#C3A9E0] uppercase tracking-wider mb-2">Profit Margin (%)</label>
                  <input
                    type="number"
                    value={bulkMargin}
                    onChange={(e) => setBulkMargin(Number(e.target.value))}
                    className={`w-full px-4 py-3 font-black text-white ${glassInput}`}
                  />
                </div>
                <button
                  onClick={applyBulkPricing}
                  className="bg-[#281E76]/80 hover:bg-[#413C8F] border border-[#C3A9E0]/45 text-white w-full md:w-auto px-8 py-3.5 rounded-xl font-black text-sm transition-all shadow-[0_10px_25px_rgba(14,10,48,0.45)] flex items-center justify-center gap-2"
                >
                  ✨ Auto Calculate All
                </button>
              </div>

              <div className="space-y-4">
                {Object.entries(gamePrices).map(([categoryKey, items]) => (
                  <div key={categoryKey} className={`overflow-hidden ${glassSubCard}`}>
                    <button
                      onClick={() => setExpandedCategory(expandedCategory === categoryKey ? null : categoryKey)}
                      className="w-full flex justify-between items-center p-5 bg-[#281E76]/35 hover:bg-[#413C8F]/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className="text-white font-bold text-sm uppercase tracking-wide">{categoryNames[categoryKey] || categoryKey}</h3>
                      </div>
                      <span className="text-xs font-bold text-[#C3A9E0] bg-[#191252]/70 px-3 py-1 rounded-full border border-[#C3A9E0]/30">
                        {items.length} items
                      </span>
                    </button>

                    {expandedCategory === categoryKey && (
                      <div className="p-6 border-t border-[#C3A9E0]/15 bg-[#191252]/45">
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
                          {(items as any[]).map((item) => (
                            <div key={item.id} className="p-4 rounded-2xl border border-[#C3A9E0]/20 bg-[#281E76]/55">
                              <h3 className="text-white/95 font-bold text-xs mb-1 uppercase truncate" title={item.name}>{item.name}</h3>
                              
                              <div className="flex gap-3 mt-3">
                                <div className="relative flex-1">
                                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C3A9E0]/65 font-bold text-xs">$</span>
                                  <input 
                                    type="text" 
                                    placeholder="Base USD"
                                    value={item.base_usd || ''} 
                                    onChange={(e) => handlePriceChange(categoryKey as keyof typeof gamePrices, item.id, e.target.value, 'base_usd')} 
                                    className={`w-full py-2 pl-7 pr-2 text-sm font-bold ${glassInput}`}
                                  />
                                </div>
                                <div className="relative flex-1">
                                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C3A9E0]/65 font-bold text-xs">Ks</span>
                                  <input 
                                    type="text" 
                                    value={item.price || ''} 
                                    onChange={(e) => handlePriceChange(categoryKey as keyof typeof gamePrices, item.id, e.target.value, 'price')} 
                                    className={`w-full py-2 pl-3 pr-8 text-[#8ee3fc] text-sm font-black ${glassInput}`}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 6: PROFIT CALCULATOR ================= */}
          {activeTab === 'calculator' && (
            <div className={`p-6 md:p-8 min-h-full ${glassCard}`}>
              <div className="max-w-3xl mx-auto mt-4">
                <div className="text-center mb-10">
                  <div className="w-16 h-16 bg-[#4C9AB2]/25 border border-[#4C9AB2]/45 text-[#9ce8ff] rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                  </div>
                  <h3 className="text-2xl font-black text-white mb-2">Profit &amp; Pricing Calculator</h3>
                  <p className="text-[#C3A9E0]/75 text-sm">ဈေးနှုန်းသတ်မှတ်ရန်အတွက် အရင်း၊ အမြတ်နှင့် အမြတ်ရာခိုင်နှုန်းကို ကြိုတင်တွက်ချက်ပါ။</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className={`space-y-5 p-6 md:p-8 ${glassSubCard}`}>
                    <h4 className="font-bold text-white border-b border-[#C3A9E0]/20 pb-3">1. အချက်အလက်များ ထည့်ပါ</h4>
                    <div>
                      <label className="block text-xs font-bold text-[#C3A9E0]/75 uppercase tracking-wider mb-2">Exchange Rate (ငွေလဲနှုန်း)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C3A9E0]/65 font-bold text-sm">Ks</span>
                        <input
                          type="number"
                          value={calcRate}
                          onChange={(e) => setCalcRate(Number(e.target.value))}
                          className={`w-full pl-12 pr-4 py-3 text-[#8ee3fc] text-lg font-black ${glassInput}`}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#C3A9E0]/75 uppercase tracking-wider mb-2">Base Cost in USD (FazerCards ဈေး)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C3A9E0]/65 font-bold text-sm">$</span>
                        <input
                          type="number"
                          value={calcUsd}
                          onChange={(e) => setCalcUsd(e.target.value)}
                          placeholder="e.g., 0.74"
                          className={`w-full pl-10 pr-4 py-3 text-white text-lg font-black ${glassInput}`}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#C3A9E0]/75 uppercase tracking-wider mb-2">Selling Price in MMK (ရောင်းမည့်ဈေး)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C3A9E0]/65 font-bold text-sm">Ks</span>
                        <input
                          type="number"
                          value={calcSell}
                          onChange={(e) => setCalcSell(e.target.value)}
                          placeholder="e.g., 3500"
                          className={`w-full pl-12 pr-4 py-3 text-white text-lg font-black ${glassInput}`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    {(() => {
                      const costMmk = Number(calcUsd) * calcRate;
                      const profit = Number(calcSell) - costMmk;
                      const margin = Number(calcSell) > 0 ? (profit / Number(calcSell)) * 100 : 0;
                      
                      return (
                        <>
                          <div className="bg-[#4C9AB2]/20 backdrop-blur-xl p-6 rounded-3xl border border-[#4C9AB2]/45 flex items-center justify-between">
                            <div>
                              <p className="text-xs font-bold text-[#9ce8ff] uppercase tracking-wider mb-1">Base Cost (အရင်း)</p>
                              <p className="text-2xl font-black text-white">
                                {costMmk > 0 ? costMmk.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} <span className="text-sm text-[#C3A9E0]">Ks</span>
                              </p>
                            </div>
                            <div className="w-12 h-12 bg-[#4C9AB2]/25 border border-[#4C9AB2]/40 rounded-2xl flex items-center justify-center text-xl">📦</div>
                          </div>

                          <div
                            className={`${
                              profit > 0
                                ? 'bg-emerald-500/20 border-emerald-400/40'
                                : profit < 0
                                ? 'bg-rose-500/20 border-rose-400/40'
                                : 'bg-[#281E76]/45 border-[#C3A9E0]/25'
                            } backdrop-blur-xl p-6 rounded-3xl border flex items-center justify-between flex-1`}
                          >
                            <div>
                              <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${profit > 0 ? 'text-emerald-300' : profit < 0 ? 'text-rose-300' : 'text-[#C3A9E0]/70'}`}>
                                Net Profit (အမြတ်ငွေ)
                              </p>
                              <p className={`text-3xl font-black ${profit > 0 ? 'text-emerald-300' : profit < 0 ? 'text-rose-300' : 'text-white'}`}>
                                {profit > 0 ? '+' : ''}
                                {profit !== 0 ? profit.toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0} <span className="text-sm">Ks</span>
                              </p>
                              {profit !== 0 && (
                                <p className={`text-sm font-bold mt-2 ${profit > 0 ? 'text-emerald-200' : 'text-rose-200'}`}>
                                  Margin: {margin.toFixed(1)}%
                                </p>
                              )}
                            </div>
                            <div
                              className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-xl ${
                                profit > 0
                                  ? 'bg-emerald-500/20 border-emerald-300/35'
                                  : profit < 0
                                  ? 'bg-rose-500/20 border-rose-300/35'
                                  : 'bg-[#281E76]/60 border-[#C3A9E0]/30'
                              }`}
                            >
                              {profit > 0 ? '📈' : profit < 0 ? '📉' : '➖'}
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 7: BROADCAST / ANNOUNCEMENTS ================= */}
          {activeTab === 'announcements' && (
            <div className={`p-6 md:p-8 min-h-full ${glassCard}`}>
              <div className="max-w-2xl mx-auto mt-4">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-[#C3A9E0]/20 border border-[#C3A9E0]/40 text-[#C3A9E0] rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
                  </div>
                  <h3 className="text-2xl font-black text-white mb-2">Send Broadcast Message</h3>
                  <p className="text-[#C3A9E0]/75 text-sm">Send a notification directly to the inbox of all users.</p>
                </div>

                <form onSubmit={handleSendAnnouncement} className={`space-y-5 p-6 md:p-8 ${glassSubCard}`}>
                  <div>
                    <label className="block text-xs font-bold text-[#C3A9E0]/75 uppercase tracking-wider mb-2">Message Title</label>
                    <input
                      type="text"
                      value={annTitle}
                      onChange={(e) => setAnnTitle(e.target.value)}
                      placeholder="E.g., Weekend Special Promo! 🔥"
                      className={`w-full px-4 py-3 text-sm font-bold ${glassInput}`}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#C3A9E0]/75 uppercase tracking-wider mb-2">Message Type</label>
                    <div className="flex gap-4">
                      <label
                        className={`flex-1 flex items-center justify-center gap-2 p-3.5 rounded-xl border cursor-pointer transition-all ${
                          annType === 'promo'
                            ? 'border-amber-300/55 bg-amber-400/20 text-amber-200'
                            : 'border-[#C3A9E0]/20 bg-[#191252]/50 text-[#C3A9E0]/70 hover:bg-[#413C8F]/40'
                        }`}
                      >
                        <input type="radio" name="type" value="promo" checked={annType === 'promo'} onChange={() => setAnnType('promo')} className="hidden" />
                        <span className="text-lg">🎁</span>
                        <span className="font-bold text-sm">Promotion</span>
                      </label>
                      <label
                        className={`flex-1 flex items-center justify-center gap-2 p-3.5 rounded-xl border cursor-pointer transition-all ${
                          annType === 'system'
                            ? 'border-[#4C9AB2]/60 bg-[#4C9AB2]/25 text-[#9ce8ff]'
                            : 'border-[#C3A9E0]/20 bg-[#191252]/50 text-[#C3A9E0]/70 hover:bg-[#413C8F]/40'
                        }`}
                      >
                        <input type="radio" name="type" value="system" checked={annType === 'system'} onChange={() => setAnnType('system')} className="hidden" />
                        <span className="text-lg">ℹ️</span>
                        <span className="font-bold text-sm">System Update</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#C3A9E0]/75 uppercase tracking-wider mb-2">Detailed Message</label>
                    <textarea
                      value={annMessage}
                      onChange={(e) => setAnnMessage(e.target.value)}
                      placeholder="Write the full details of your announcement here..."
                      rows={5}
                      className={`w-full px-4 py-3 text-sm resize-none ${glassInput}`}
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSendingAnn}
                    className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-wide transition-all flex items-center justify-center gap-2 ${
                      isSendingAnn
                        ? 'bg-white/10 text-white/40 border border-white/15 cursor-not-allowed'
                        : 'bg-gradient-to-r from-[#4C9AB2] via-[#413C8F] to-[#C3A9E0] hover:opacity-95 text-white border border-[#C3A9E0]/50 shadow-[0_12px_30px_rgba(76,154,178,0.4)]'
                    }`}
                  >
                    {isSendingAnn ? 'Sending...' : 'Send Broadcast Now'}
                  </button>
                </form>
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}