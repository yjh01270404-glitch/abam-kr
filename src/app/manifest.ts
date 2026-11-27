import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '아름다운 밤, 아밤(Abam.kr) — 서울·경기 프라이빗 홈케어 & 호텔 방문 마사지',
    short_name: '아밤 (Abam)',
    description: '서울·경기 전역 자택·호텔 1:1 방문 프리미엄 수기 케어. 선입금·예약금 없는 100% 대면결제 정찰 요금 시스템.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080c16',
    theme_color: '#080c16',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    shortcuts: [
      {
        name: '예약 및 고객지원 (010-6607-2239)',
        short_name: '예약상담',
        description: '고객센터 010-6607-2239 예약 및 이용 안내',
        url: '/support',
        icons: [{ src: '/icon.png', sizes: '192x192' }],
      },
      {
        name: '문자 간편예약 (30초 접수)',
        short_name: '문자예약',
        description: '통화 없이 문자로 간편하게 예약 신청',
        url: '/#fast-booking-builder',
        icons: [{ src: '/icon.png', sizes: '192x192' }],
      },
      {
        name: '코스 및 정찰제 요금표',
        short_name: '요금안내',
        description: '타이·아로마·스페셜 60분/90분/120분 정찰 요금표',
        url: '/#courses',
        icons: [{ src: '/icon.png', sizes: '192x192' }],
      },
      {
        name: '서울·경기 지역별 안내',
        short_name: '지역안내',
        description: '서울 25개 구 및 경기·인천 전 지역 1:1 방문 케어 안내',
        url: '/keywords',
        icons: [{ src: '/icon.png', sizes: '192x192' }],
      },
    ],
  };
}
