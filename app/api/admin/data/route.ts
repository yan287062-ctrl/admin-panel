import { NextResponse } from 'next/server';
import { getAdminSupabase, verifyAdminRequest } from '../../../../lib/admin-auth';

const ALLOWED_ORDER_STATUSES = new Set(['pending', 'approved', 'done', 'success', 'refunded', 'failed']);

function getClientIp(request: Request): string {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

async function writeAuditLog(
  supabase: ReturnType<typeof getAdminSupabase>,
  adminUser: string,
  action: string,
  target: string,
  details: string,
  ip: string
) {
  try {
    await supabase.from('admin_audit_logs').insert([
      { admin_user: adminUser, action, target, details, ip_address: ip },
    ]);
  } catch {
    // Do not block main action if audit table is missing
  }
}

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

    if (scope === 'security') {
      const [logsRes, banRes, slipsRes] = await Promise.all([
        supabase.from('admin_audit_logs').select('*').order('created_at', { ascending: false }).limit(120),
        supabase.from('blacklisted_users').select('*').order('created_at', { ascending: false }),
        supabase.from('verified_slips').select('*').order('created_at', { ascending: false }).limit(120),
      ]);
      return NextResponse.json({
        ok: true,
        auditLogs: logsRes.data || [],
        blacklist: banRes.data || [],
        verifiedSlips: slipsRes.data || [],
      });
    }

    if (scope === 'store') {
      const [settingsRes, promoRes] = await Promise.all([
        supabase.from('store_settings').select('*').eq('key', 'main').maybeSingle(),
        supabase.from('promo_codes').select('*').order('created_at', { ascending: false }),
      ]);
      return NextResponse.json({
        ok: true,
        storeSettings: settingsRes.data?.value || null,
        promoCodes: promoRes.data || [],
      });
    }

    const [ordersRes, walletRes, usersRes, pricesRes, logsRes, banRes, slipsRes, promoRes, settingsRes] =
      await Promise.all([
        supabase.from('orders').select('*').order('created_at', { ascending: false }),
        supabase.from('wallet_history').select('*').order('created_at', { ascending: false }),
        supabase.from('users_wallet').select('*').order('balance', { ascending: false }),
        supabase.from('game_prices').select('*'),
        supabase.from('admin_audit_logs').select('*').order('created_at', { ascending: false }).limit(120),
        supabase.from('blacklisted_users').select('*').order('created_at', { ascending: false }),
        supabase.from('verified_slips').select('*').order('created_at', { ascending: false }).limit(120),
        supabase.from('promo_codes').select('*').order('created_at', { ascending: false }),
        supabase.from('store_settings').select('*').eq('key', 'main').maybeSingle(),
      ]);

    return NextResponse.json({
      ok: true,
      orders: ordersRes.data || [],
      walletTopups: walletRes.data || [],
      users: usersRes.data || [],
      prices: pricesRes.data || [],
      auditLogs: logsRes.data || [],
      blacklist: banRes.data || [],
      verifiedSlips: slipsRes.data || [],
      promoCodes: promoRes.data || [],
      storeSettings: settingsRes.data?.value || null,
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

  const adminUser = session.username || 'admin';
  const ip = getClientIp(request);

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
      await writeAuditLog(supabase, adminUser, 'ORDER_STATUS', String(id), `Set status to ${status}`, ip);
      return NextResponse.json({ ok: true });
    }

    // 2. Delete Order
    if (action === 'delete_order') {
      const id = body?.id;
      if (!id) return NextResponse.json({ ok: false, error: 'Missing order id' }, { status: 400 });
      const { error } = await supabase.from('orders').delete().eq('id', id);
      if (error) throw error;
      await writeAuditLog(supabase, adminUser, 'ORDER_DELETE', String(id), 'Deleted order record', ip);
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

      await writeAuditLog(
        supabase,
        adminUser,
        'ORDER_REFUND',
        String(id),
        `Refunded ${refundAmt.toLocaleString()} Ks to ${order.user_email}`,
        ip
      );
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

      await writeAuditLog(
        supabase,
        adminUser,
        'WALLET_APPROVE',
        topup.email,
        `Approved +${creditAmt.toLocaleString()} Ks (req #${id})`,
        ip
      );
      return NextResponse.json({ ok: true });
    }

    // 5. Delete Wallet Topup Record
    if (action === 'delete_wallet') {
      const id = body?.id;
      if (!id) return NextResponse.json({ ok: false, error: 'Missing topup id' }, { status: 400 });
      const { error } = await supabase.from('wallet_history').delete().eq('id', id);
      if (error) throw error;
      await writeAuditLog(supabase, adminUser, 'WALLET_DELETE', String(id), 'Deleted wallet topup record', ip);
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

      await writeAuditLog(
        supabase,
        adminUser,
        'WALLET_ADJUST',
        email,
        `${mode === 'add' ? '+' : '-'}${amount.toLocaleString()} Ks (${currentBal.toLocaleString()} -> ${nextBal.toLocaleString()} Ks)`,
        ip
      );
      return NextResponse.json({ ok: true, balance: nextBal });
    }

    // 7. Save Game Prices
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
      await writeAuditLog(supabase, adminUser, 'PRICES_SAVE', 'game_prices', `Saved ${items.length} price items`, ip);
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
      await writeAuditLog(supabase, adminUser, 'BROADCAST', title, `Type: ${type}`, ip);
      return NextResponse.json({ ok: true });
    }

    // 9. Blacklist Add
    if (action === 'blacklist_add') {
      const identifier = String(body?.identifier || '').trim().toLowerCase();
      const type = body?.type === 'player_id' ? 'player_id' : 'email';
      const reason = String(body?.reason || 'Suspicious / Spam activity').trim();
      if (!identifier) {
        return NextResponse.json({ ok: false, error: 'Email or Player ID required' }, { status: 400 });
      }
      const { error } = await supabase
        .from('blacklisted_users')
        .upsert([{ identifier, type, reason, banned_by: adminUser }], { onConflict: 'identifier' });
      if (error) throw error;
      await writeAuditLog(supabase, adminUser, 'BLACKLIST_ADD', identifier, `${type}: ${reason}`, ip);
      return NextResponse.json({ ok: true });
    }

    // 10. Blacklist Remove
    if (action === 'blacklist_remove') {
      const id = body?.id;
      const identifier = String(body?.identifier || '').trim();
      if (!id && !identifier) {
        return NextResponse.json({ ok: false, error: 'Missing blacklist id' }, { status: 400 });
      }
      const query = id
        ? supabase.from('blacklisted_users').delete().eq('id', id)
        : supabase.from('blacklisted_users').delete().ilike('identifier', identifier);
      const { error } = await query;
      if (error) throw error;
      await writeAuditLog(supabase, adminUser, 'BLACKLIST_REMOVE', identifier || String(id), 'Unbanned user', ip);
      return NextResponse.json({ ok: true });
    }

    // 11. Register Verified Slip Ref ID (Prevent Reuse)
    if (action === 'register_slip_ref') {
      const refId = String(body?.ref_id || '').trim().toUpperCase();
      if (!refId || refId.length < 4) {
        return NextResponse.json({ ok: false, error: 'Valid Ref ID (min 4 chars) required' }, { status: 400 });
      }

      const { data: existing } = await supabase
        .from('verified_slips')
        .select('*')
        .eq('ref_id', refId)
        .maybeSingle();

      if (existing) {
        return NextResponse.json(
          { ok: false, duplicate: true, existingSlip: existing, error: `DUPLICATE! Ref ID ${refId} ကို အသုံးပြုပြီးသား ဖြစ်နေပါသည်။` },
          { status: 409 }
        );
      }

      const { error } = await supabase.from('verified_slips').insert([
        {
          ref_id: refId,
          provider: String(body?.provider || 'KPay/Wave'),
          amount: Number(body?.amount || 0),
          order_id: body?.order_id ? String(body.order_id) : null,
          wallet_id: body?.wallet_id ? String(body.wallet_id) : null,
          slip_url: body?.slip_url ? String(body.slip_url) : null,
          checked_by: adminUser,
        },
      ]);
      if (error) throw error;
      await writeAuditLog(supabase, adminUser, 'SLIP_VERIFIED', refId, `Amount: ${body?.amount || 0} Ks`, ip);
      return NextResponse.json({ ok: true });
    }

    // 12. Delete Verified Slip Record
    if (action === 'delete_slip_ref') {
      const id = body?.id;
      if (!id) return NextResponse.json({ ok: false, error: 'Missing slip record id' }, { status: 400 });
      const { error } = await supabase.from('verified_slips').delete().eq('id', id);
      if (error) throw error;
      await writeAuditLog(supabase, adminUser, 'SLIP_DELETE', String(id), 'Removed slip record', ip);
      return NextResponse.json({ ok: true });
    }

    // 13. Promo Code Create
    if (action === 'promo_create') {
      const code = String(body?.code || '').trim().toUpperCase().replace(/\s+/g, '');
      const discountType = body?.discount_type === 'percent' ? 'percent' : 'flat';
      const discountValue = Number(body?.discount_value);
      const minOrderMmk = Number(body?.min_order_mmk || 0);
      const maxUses = Math.max(1, Number(body?.max_uses || 100));

      if (!code || !Number.isFinite(discountValue) || discountValue <= 0) {
        return NextResponse.json({ ok: false, error: 'Invalid promo code or discount value' }, { status: 400 });
      }
      const { error } = await supabase.from('promo_codes').insert([
        {
          code,
          discount_type: discountType,
          discount_value: discountValue,
          min_order_mmk: minOrderMmk,
          max_uses: maxUses,
          is_active: true,
        },
      ]);
      if (error) throw error;
      await writeAuditLog(
        supabase,
        adminUser,
        'PROMO_CREATE',
        code,
        `${discountType === 'percent' ? `${discountValue}%` : `${discountValue} Ks`} (max ${maxUses})`,
        ip
      );
      return NextResponse.json({ ok: true });
    }

    // 14. Promo Code Toggle Active
    if (action === 'promo_toggle') {
      const id = body?.id;
      const isActive = Boolean(body?.is_active);
      if (!id) return NextResponse.json({ ok: false, error: 'Missing promo id' }, { status: 400 });
      const { error } = await supabase.from('promo_codes').update({ is_active: isActive }).eq('id', id);
      if (error) throw error;
      await writeAuditLog(supabase, adminUser, 'PROMO_TOGGLE', String(id), `is_active=${isActive}`, ip);
      return NextResponse.json({ ok: true });
    }

    // 15. Promo Code Delete
    if (action === 'promo_delete') {
      const id = body?.id;
      if (!id) return NextResponse.json({ ok: false, error: 'Missing promo id' }, { status: 400 });
      const { error } = await supabase.from('promo_codes').delete().eq('id', id);
      if (error) throw error;
      await writeAuditLog(supabase, adminUser, 'PROMO_DELETE', String(id), 'Deleted promo code', ip);
      return NextResponse.json({ ok: true });
    }

    // 16. Save Storefront Settings (Maintenance, Payment Accounts, Out-of-Stock IDs)
    if (action === 'save_store_settings') {
      const settings = body?.settings;
      if (!settings || typeof settings !== 'object') {
        return NextResponse.json({ ok: false, error: 'Invalid settings payload' }, { status: 400 });
      }
      const { error } = await supabase
        .from('store_settings')
        .upsert([{ key: 'main', value: settings, updated_at: new Date().toISOString() }], { onConflict: 'key' });
      if (error) throw error;
      await writeAuditLog(
        supabase,
        adminUser,
        'STORE_SETTINGS',
        'main',
        `Maintenance=${Boolean(settings.maintenance_mode)}, OOS=${Array.isArray(settings.out_of_stock_ids) ? settings.out_of_stock_ids.length : 0}`,
        ip
      );
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: 'Unknown action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Server error' }, { status: 500 });
  }
}