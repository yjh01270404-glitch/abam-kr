import { NextResponse } from 'next/server';

export async function GET() {
  const vcf = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:아밤 홈케어 (Abam.kr 직통예약)',
    'ORG:아름다운 밤 아밤 (Abam.kr)',
    'TEL;TYPE=CELL,VOICE,MSG:010-6607-2239',
    'URL:https://abam.kr',
    'NOTE:전원 20대 관리사 · 서울·경기·인천 100% 대면결제 1:1 방문 홈케어 | 매일 18:00~05:00',
    'END:VCARD',
    '',
  ].join('\r\n');

  return new NextResponse(vcf, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="Abam-HomeCare-01066072239.vcf"',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
