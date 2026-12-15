import { NextResponse } from 'next/server';
import { getAdminSupabase, verifyAdminRequest } from '../../../../lib/admin-auth';

export async function POST(request: Request) {
  const session = await verifyAdminRequest(request);
  if (!session.valid) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const slipUrl = String(body?.slip_url || '').trim();
    const manualRefId = String(body?.manual_ref_id || '').trim().toUpperCase();
    const supabase = getAdminSupabase();

    // Mode A: Manual Ref ID Duplicate Check
    if (manualRefId) {
      const { data: existing } = await supabase
        .from('verified_slips')
        .select('*')
        .eq('ref_id', manualRefId)
        .maybeSingle();

      return NextResponse.json({
        ok: true,
        aiUsed: false,
        extracted: { ref_id: manualRefId },
        duplicate: Boolean(existing),
        existingSlip: existing || null,
      });
    }

    if (!slipUrl) {
      return NextResponse.json({ ok: false, error: 'Slip URL or Ref ID is required' }, { status: 400 });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) {
      return NextResponse.json({
        ok: true,
        aiUsed: false,
        message: 'Vercel Env ထဲမှာ GEMINI_API_KEY မထည့်ရသေးပါ — Ref ID ကို ကိုယ်တိုင်ရိုက်ထည့်ပြီး Duplicate စစ်နိုင်ပါသည်။',
        duplicate: false,
        existingSlip: null,
      });
    }

    // Fetch slip image server-side
    const imgRes = await fetch(slipUrl);
    if (!imgRes.ok) {
      return NextResponse.json({ ok: false, error: 'Slip ပုံကို ဆွဲယူ၍ မရပါ' }, { status: 400 });
    }
    const contentType = imgRes.headers.get('content-type') || 'image/jpeg';
    const base64Data = Buffer.from(await imgRes.arrayBuffer()).toString('base64');

    const prompt =
      'Extract payment receipt details from this Myanmar KPay or WavePay screenshot. ' +
      'Return ONLY valid JSON with keys: {"provider":"KBZPay|WavePay|Unknown","ref_id":"exact transaction number or last 6-20 digits","amount":number,"sender":"sender name or phone","receiver":"receiver name or phone","date_time":"string"}. ' +
      'If unreadable, set ref_id to empty string.';

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                { inline_data: { mime_type: contentType, data: base64Data } },
              ],
            },
          ],
          generationConfig: { responseMimeType: 'application/json', temperature: 0 },
        }),
      }
    );

    const geminiJson = await geminiRes.json();
    const rawText = geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    let extracted: any = {};
    try {
      extracted = JSON.parse(rawText.replace(/```json|```/g, '').trim());
    } catch {
      extracted = { ref_id: '', provider: 'Unknown', amount: 0 };
    }

    const normalizedRef = String(extracted?.ref_id || '').trim().toUpperCase();
    let existingSlip = null;

    if (normalizedRef.length >= 4) {
      const { data: existing } = await supabase
        .from('verified_slips')
        .select('*')
        .eq('ref_id', normalizedRef)
        .maybeSingle();
      existingSlip = existing || null;
    }

    return NextResponse.json({
      ok: true,
      aiUsed: true,
      extracted: {
        provider: extracted?.provider || 'Unknown',
        ref_id: normalizedRef,
        amount: Number(extracted?.amount || 0),
        sender: extracted?.sender || '',
        receiver: extracted?.receiver || '',
        date_time: extracted?.date_time || '',
      },
      duplicate: Boolean(existingSlip),
      existingSlip,
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Slip check failed' }, { status: 500 });
  }
}