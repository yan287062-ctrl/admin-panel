import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const TELEGRAM_BOT_TOKEN = '8911924033:AAHoXq6poQPUBkOhT1nOLRr2ZmrCDbH_2lc';
const TELEGRAM_CHAT_ID = '1934339791';
const FAZER_API_KEY = 'fc_b81b5a48bd470b2a29e6de1b';

const supabaseUrl = 'https://admin.painggyishop.cyou/api/supabase';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlamZoc3V3YWptemlrbXVkbWNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA4NzUsImV4cCI6MjEwMzMzNjg3NX0.x3EVXbqCmrq0yiGlKI6GrWadKWU9TuXKs5F3w8uJNQA';
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action') || 'balance';

    if (action === 'balance') {
      const candidateUrls = [
        'https://reseller.fazercards.com/api/v1/balance',
        'https://reseller.fazercards.com/api/v1/user',
        'https://reseller.fazercards.com/api/v1/profile',
        'https://reseller.fazercards.com/api/v1/account',
      ];

      for (const url of candidateUrls) {
        try {
          const res = await fetch(url, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${FAZER_API_KEY}`,
            },
            cache: 'no-store',
          });
          if (res.ok) {
            const data = await res.json();
            return NextResponse.json({ ok: true, source: url, data });
          }
        } catch {
          // Try next endpoint
        }
      }

      return NextResponse.json(
        { ok: false, error: 'FazerCards reseller API balance endpoint မတွေ့ပါ' },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: false, error: 'Unsupported action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { order_id, player_id, zone_id, item_name, game_name, price } = body;

    const fazerResponse = await fetch('https://reseller.fazercards.com/api/v1/order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${FAZER_API_KEY}`
      },
      body: JSON.stringify({
        game: game_name,
        item: item_name,
        player_id: player_id,
        zone_id: zone_id || ''
      })
    });

    const fazerData = await fazerResponse.json();
    let statusMsg = '';
    let isSuccess = false;

    if (fazerData.ok || fazerData.success) {
      isSuccess = true;
      statusMsg = '✅ FazerCards တွင် အောင်မြင်စွာ ဝယ်ယူပြီးပါပြီ။ (Auto-Topup Success)';
      await supabase.from('orders').update({ status: 'success' }).eq('id', order_id);
    } else {
      statusMsg = `❌ ဝယ်ယူမှု ကျရှုံးပါသည်: ${fazerData.message || 'Unknown Error'}`;
      await supabase.from('orders').update({ status: 'pending' }).eq('id', order_id);
    }

    const message = `
🆕 <b>Auto-Fill System Report</b> 🤖
━━━━━━━━━━━━━━━━━━
🎮 Game: ${game_name}
💎 Item: ${item_name}
💰 Price: ${price} Ks
🆔 ID: <code>${player_id}</code> ${zone_id ? `| Zone: <code>${zone_id}</code>` : ''}
🧾 Order ID: <code>${order_id}</code>
━━━━━━━━━━━━━━━━━━
📊 <b>Status:</b> ${statusMsg}
    `;

    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message, parse_mode: 'HTML' })
    });

    return NextResponse.json({ success: isSuccess, message: isSuccess ? "FazerCards သို့ အော်ဒါဝင်ပြီး Telegram သို့ Report ပို့ပြီးပါပြီ ✅" : statusMsg });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}