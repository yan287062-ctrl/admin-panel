import { NextResponse } from 'next/server';
import { getAdminSupabase, verifyAdminRequest } from '../../../../lib/admin-auth';

const ALLOWED_ORDER_STATUSES = new Set(['pending', 'approved', 'done', 'success', 'refunded', 'failed']);

export async function GET(request: Request) {
  const session = await verifyAdminRequest(request);
  if (!session.valid) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = getAdminSupabase();
    const { searchParams } = new URL(request.url);
    const scope = searchParams.get('scope') || 'all';

    if (scope === 'orders') {
      const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return NextResponse.json({ ok: true, orders: data || [] });
    }

    if (scope === 'wallet') {
      const { data, error } = await supabase.from('wallet_history').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return NextResponse.json({ ok: true, walletTopups: data || [] });
    }

    if (scope === 'users') {
      const { data, error } = await supabase.from('users_wallet').select('*').order('balance', { ascending: false });
      if (error) throw error;
      return NextResponse.json({ ok: true, users: data || [] });
    }

    if (scope === 'prices') {
      const { data, error } = await supabase.from('game_prices').select('*');
      if (error) throw error;
      return NextResponse.json({ ok: true, prices: data || [] });
    }

    const [ordersRes, walletRes, usersRes, pricesRes] = await Promise.all([
      supabase.from('orders').select('*').order('created_at', { ascending: false }),
      supabase.from('wallet_history').select('*').order('created_at', { ascending: false }),
      supabase.from('users_wallet').select('*').order('balance', { ascending: false }),
      supabase.from('game_prices').select('*'),
    ]);

    return NextResponse.json({
      ok: true,
      orders: ordersRes.data || [],
      walletTopups: walletRes.data || [],
      users: usersRes.data || [],
      prices: pricesRes.data || [],
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Database read error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await verifyAdminRequest(request);
  if (!session.valid) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const action = String(body?.action || '');
    const supabase = getAdminSupabase();

    // 1. Update Order Status
    if (action === 'update_order_status') {
      const id = body?.id;
      const status = String(body?.status || '').toLowerCase();
      if (!id || !ALLOWED_ORDER_STATUSES.has(status)) {
        return NextResponse.json({ ok: false, error: 'Invalid order id or status' }, { status: 400 });
      }
      const { error } = await supabase.from('orders').update({ status }).eq('id', id);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    // 2. Delete Order
    if (action === 'delete_order') {
      const id = body?.id;
      if (!id) return NextResponse.json({ ok: false, error: 'Missing order id' }, { status: 400 });
      const { error } = await supabase.from('orders').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    // 3. Safe Refund Order (prevents double refund)
    if (action === 'refund_order') {
      const id = body?.id;
      if (!id) return NextResponse.json({ ok: false, error: 'Missing order id' }, { status: 400 });

      const { data: order, error: findErr } = await supabase
        .from('orders')
        .select('id, user_email, price, status')
        .eq('id', id)
        .single();

      if (findErr || !order) {
        return NextResponse.json({ ok: false, error: 'Order not found' }, { status: 404 });
      }
      if (order.status === 'refunded') {
        return NextResponse.json({ ok: false, error: 'Order is already refunded' }, { status: 409 });
      }
      if (!order.user_email) {
        return NextResponse.json({ ok: false, error: 'Order has no customer email' }, { status: 400 });
      }

      const refundAmt = Number(order.price) || 0;
      const { error: updOrderErr } = await supabase
        .from('orders')
        .update({ status: 'refunded' })
        .eq('id', id)
        .neq('status', 'refunded');
      if (updOrderErr) throw updOrderErr;

      const { data: walletRow } = await supabase
        .from('users_wallet')
        .select('balance')
        .ilike('email', order.user_email)
        .maybeSingle();

      if (walletRow) {
        await supabase
          .from('users_wallet')
          .update({ balance: Number(walletRow.balance || 0) + refundAmt })
          .ilike('email', order.user_email);
      } else {
        await supabase.from('users_wallet').insert([{ email: order.user_email, balance: refundAmt }]);
      }

      return NextResponse.json({ ok: true });
    }

    // 4. Safe Approve Wallet Topup (prevents double credit)
    if (action === 'approve_wallet') {
      const id = body?.id;
      if (!id) return NextResponse.json({ ok: false, error: 'Missing topup id' }, { status: 400 });

      const { data: topup, error: topupErr } = await supabase
        .from('wallet_history')
        .select('id, email, amount, status')
        .eq('id', id)
        .single();

      if (topupErr || !topup) {
        return NextResponse.json({ ok: false, error: 'Top-up request not found' }, { status: 404 });
      }
      if (topup.status === 'done') {
        return NextResponse.json({ ok: false, error: 'Already approved' }, { status: 409 });
      }

      const creditAmt = Number(topup.amount) || 0;
      const { error: markErr } = await supabase
        .from('wallet_history')
        .update({ status: 'done' })
        .eq('id', id)
        .eq('status', 'pending');
      if (markErr) throw markErr;

      const { data: walletRow } = await supabase
        .from('users_wallet')
        .select('balance')
        .ilike('email', topup.email)
        .maybeSingle();

      if (walletRow) {
        await supabase
          .from('users_wallet')
          .update({ balance: Number(walletRow.balance || 0) + creditAmt })
          .ilike('email', topup.email);
      } else {
        await supabase.from('users_wallet').insert([{ email: topup.email, balance: creditAmt }]);
      }

      return NextResponse.json({ ok: true });
    }

    // 5. Delete Wallet Topup Record
    if (action === 'delete_wallet') {
      const id = body?.id;
      if (!id) return NextResponse.json({ ok: false, error: 'Missing topup id' }, { status: 400 });
      const { error } = await supabase.from('wallet_history').delete().eq('id', id);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    // 6. Manual User Wallet Balance Adjust
    if (action === 'adjust_wallet') {
      const email = String(body?.email || '').trim();
      const amount = Number(body?.amount);
      const mode = body?.mode === 'sub' ? 'sub' : 'add';

      if (!email || !Number.isFinite(amount) || amount <= 0) {
        return NextResponse.json({ ok: false, error: 'Invalid email or amount' }, { status: 400 });
      }

      const { data: walletRow, error: findErr } = await supabase
        .from('users_wallet')
        .select('balance')
        .ilike('email', email)
        .maybeSingle();

      if (findErr || !walletRow) {
        return NextResponse.json({ ok: false, error: 'User wallet not found' }, { status: 404 });
      }

      const currentBal = Number(walletRow.balance || 0);
      const nextBal = mode === 'add' ? currentBal + amount : Math.max(0, currentBal - amount);

      const { error: updErr } = await supabase
        .from('users_wallet')
        .update({ balance: nextBal })
        .ilike('email', email);
      if (updErr) throw updErr;

      return NextResponse.json({ ok: true, balance: nextBal });
    }

    // 7. Save Game Prices (Batched Upsert)
    if (action === 'save_prices') {
      const items = Array.isArray(body?.items) ? body.items : [];
      if (items.length === 0) {
        return NextResponse.json({ ok: false, error: 'No items to save' }, { status: 400 });
      }

      const batchSize = 200;
      for (let i = 0; i < items.length; i += batchSize) {
        const chunk = items.slice(i, i + batchSize);
        const { error } = await supabase.from('game_prices').upsert(chunk, { onConflict: 'id' });
        if (error) throw error;
      }

      return NextResponse.json({ ok: true, count: items.length });
    }

    // 8. Broadcast Announcement
    if (action === 'send_announcement') {
      const title = String(body?.title || '').trim();
      const message = String(body?.message || '').trim();
      const type = body?.type === 'system' ? 'system' : 'promo';

      if (!title || !message) {
        return NextResponse.json({ ok: false, error: 'Title and message are required' }, { status: 400 });
      }

      const { error } = await supabase.from('announcements').insert([{ title, message, type }]);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: 'Unknown action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Server error' }, { status: 500 });
  }
}