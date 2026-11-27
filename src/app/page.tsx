import type { Metadata } from 'next';
import { DISTRICTS } from '../lib/region-data';
import AbamLanding from '../components/AbamLanding';
import { KO } from '../lib/landing-content';
import {
  INDEXABLE_KEYWORDS,
  STREET_SEO,
  HOTEL_SEO,
  APARTMENT_SEO,
  SEOUL_SEO,
  GYEONGGI_SEO,
  INCHEON_SEO,
} from '../lib/seo-keywords';

export const metadata: Metadata = {
  title: '⚡[전원20대·선입금0원] 서울·경기 출장마사지 홈타이 아밤 | 100% 대면결제',
  description:
    '⭐평점 4.9 (리뷰 376개) | ☎ 010-6607-2239 전원 20대 전문 관리사 서울 25개구·경기 전지역 30분 도착 보장! 예약금·선입금 일절 없는 100% 대면결제. A코스(로얄 타이) 8만·B코스(힐링 아로마) 9만·C코스(스페셜 건식타이+힐링아로마) 12만 정찰제.',
  alternates: {
    canonical: 'https://abam.kr',
  },
};

const POPULAR_AREAS = [
  '출장마사지', '출장안마', '출장홈타이', '홈타이',
  '방문마사지', '호텔출장마사지', '대면결제출장마사지', '선입금없는출장마사지',
  '서울출장마사지', '서울출장안마', '경기출장마사지', '경기출장안마',
  '강남출장마사지', '강남출장안마', '역삼출장마사지', '선릉출장마사지',
  '서초출장마사지', '반포출장마사지', '송파출장마사지', '잠실출장마사지',
  '마포출장마사지', '홍대출장마사지', '용산출장마사지', '이태원출장마사지',
  '영등포출장마사지', '여의도출장마사지', '성수출장마사지', '건대출장마사지',
  '종로출장마사지', '명동출장마사지', '강서출장마사지', '마곡출장마사지',
  '구로출장마사지', '신림출장마사지', '사당출장마사지', '천호출장마사지',
  '수원출장마사지', '인계동출장마사지', '분당출장마사지', '판교출장마사지',
  '일산출장마사지', '부천출장마사지', '안양출장마사지', '평택출장마사지',
  '동탄출장마사지', '용인출장마사지', '김포출장마사지', '파주출장마사지',
  '하남출장마사지', '남양주출장마사지', '의정부출장마사지', '안산출장마사지',
  '시흥출장마사지', '광명출장마사지', '인천출장마사지', '송도출장마사지',
  '청라출장마사지', '구월동출장마사지', '부평출장마사지', '화성출장마사지',
  '군포출장마사지', '산본출장마사지', '오산출장마사지', '이천출장마사지',
];

const ALL_AREA_LINKS = Array.from(
  new Set([
    ...INDEXABLE_KEYWORDS,
    ...STREET_SEO,
    ...HOTEL_SEO,
    ...APARTMENT_SEO,
    ...SEOUL_SEO,
    ...GYEONGGI_SEO,
    ...INCHEON_SEO,
    ...POPULAR_AREAS,
    ...DISTRICTS.map((d) => `${d.short}출장마사지`),
  ]),
);

export default function HomePage() {
  return <AbamLanding c={KO} areaLinks={ALL_AREA_LINKS} />;
}
