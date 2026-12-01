import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const LEGACY_EN_TO_KO: Record<string, string> = {
  anyang: '안양출장마사지',
  bucheon: '부천출장마사지',
  bundang: '분당출장마사지',
  dobong: '도봉출장마사지',
  dongdaemun: '동대문출장마사지',
  dongjak: '동작출장마사지',
  dongtan: '동탄출장마사지',
  eunpyeong: '은평출장마사지',
  gangbuk: '강북출장마사지',
  gangdong: '강동출장마사지',
  gangnam: '강남출장마사지',
  gangseo: '강서출장마사지',
  geumcheon: '금천출장마사지',
  gimpo: '김포출장마사지',
  guro: '구로출장마사지',
  gwanak: '관악출장마사지',
  gwangjin: '광진출장마사지',
  ilsan: '일산출장마사지',
  incheon: '인천출장마사지',
  jongno: '종로출장마사지',
  junggu: '중구출장마사지',
  jungnang: '중랑출장마사지',
  mapo: '마포출장마사지',
  nowon: '노원출장마사지',
  pyeongtaek: '평택출장마사지',
  seocho: '서초출장마사지',
  seodaemun: '서대문출장마사지',
  seongbuk: '성북출장마사지',
  seongdong: '성동출장마사지',
  songpa: '송파출장마사지',
  suwon: '수원출장마사지',
  yangcheon: '양천출장마사지',
  yeongdeungpo: '영등포출장마사지',
  yongsan: '용산출장마사지',
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 빈 /seo/ 요청인 경우 아밤 공식 페이지로 이동
  if (pathname === '/seo' || pathname === '/seo/') {
    return NextResponse.redirect(new URL(`/seo/${encodeURIComponent('아밤출장마사지')}`, request.url), 301);
  }

  if (pathname.startsWith('/seo/')) {
    const slug = pathname.slice(5).replace(/\/+$/, '').toLowerCase();
    const mapped = LEGACY_EN_TO_KO[slug];
    if (mapped) {
      return NextResponse.redirect(new URL(`/seo/${encodeURIComponent(mapped)}`, request.url), 301);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/seo/:path*'],
};
