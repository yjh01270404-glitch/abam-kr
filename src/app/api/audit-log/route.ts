import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const ua = req.headers.get('user-agent') || '';
    const ip = req.headers.get('x-forwarded-for') || '';
    const kst = new Date(Date.now() + 9 * 3600000).toISOString().replace('T', ' ').slice(0, 19) + ' KST';
    console.log('[REAL_LEAD_EVENT]', JSON.stringify({ kst, ip, ua: ua.slice(0, 120), ...body }));

    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChatId = process.env.TELEGRAM_CHAT_ID;
    if (tgToken && tgChatId) {
      const msg =
        `🔔 [실시간 문의버튼 클릭 감지]\n` +
        `• 사이트: ${body.source || 'web'}\n` +
        `• 채널: ${body.method || body.bookingChannel || '-'}\n` +
        `• 내용: ${body.summary || body.preview || body.course || '-'}\n` +
        `• 시각: ${kst}`;
      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: tgChatId, text: msg }),
        signal: AbortSignal.timeout(2000),
      }).catch(() => {});
    }

    return NextResponse.json(
      { success: true, timestamp: new Date().toISOString() },
      {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      },
    );
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid audit log payload' }, { status: 400 });
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
