import type { Metadata } from 'next';
import { DISTRICTS } from '../lib/region-data';
import { variantTarget } from '../lib/seo-keywords';
import AbamLanding from '../components/AbamLanding';
import { KO } from '../lib/landing-content';

export const metadata: Metadata = {
  title: { absolute: '서울·경기·인천 출장마사지 · 출장안마 · 홈타이 | 100% 대면결제 — 아밤 홈타이' },
  description:
    '아밤 홈타이(아름다운밤 홈타이)는 강남·서초·송파·마포 등 서울 25개구와 경기·인천 전 지역 20~30분 빠른 방문이 가능한 20대 전문 선입금 없는 100% 대면결제 출장마사지·출장안마·홈타이입니다.',
  alternates: {
    canonical: 'https://abam.kr/',
  },
};

const POPULAR_AREAS = [
  '출장마사지', '출장안마', '출장홈타이', '홈타이',
  '방문마사지', '호텔출장마사지', '대면결제출장마사지', '선입금없는출장마사지',
  '서울출장마사지', '서울출장안마', '서울홈타이', '경기출장마사지', '경기출장안마', '아밤출장마사지',
  '출장마사지가격표', '심야출장마사지',
  '강남출장마사지', '강남출장안마', '서초출장마사지', '송파출장마사지', '강동출장마사지',
  '마포출장마사지', '용산출장마사지', '영등포출장마사지', '성동출장마사지', '광진출장마사지',
  '종로출장마사지', '중구출장마사지', '동대문출장마사지', '서대문출장마사지', '은평출장마사지',
  '강서출장마사지', '양천출장마사지', '구로출장마사지', '금천출장마사지', '동작출장마사지', '관악출장마사지',
  '성북출장마사지', '강북출장마사지', '도봉출장마사지', '노원출장마사지', '중랑출장마사지',
  '수원출장마사지', '분당출장마사지', '성남출장마사지', '용인출장마사지',
  '일산출장마사지', '고양출장마사지', '부천출장마사지', '안양출장마사지',
  '동탄출장마사지', '화성출장마사지', '평택출장마사지', '김포출장마사지', '파주출장마사지',
  '하남출장마사지', '구리출장마사지', '남양주출장마사지', '의정부출장마사지',
  '안산출장마사지', '시흥출장마사지', '광명출장마사지', '군포출장마사지', '오산출장마사지', '의왕출장마사지', '이천출장마사지',
  '인천출장마사지', '송도출장마사지', '청라출장마사지', '구월동출장마사지', '부평출장마사지', '주안출장마사지',
];

// 홈 화면에서는 사이트맵에 등록된 대표 허브 URL 만 연결해 내부 링크 신호와 크롤링 예산을 집중한다.
// (전체 2,150+ 세부 동/도로명/상권 디렉터리는 /keywords 에서 탐색 가능)
const SEOUL_SHORTS = new Set(DISTRICTS.filter((d) => !d.city).map((d) => d.short));
const CORE_AREA_LINKS = Array.from(
  new Set([
    ...POPULAR_AREAS,
    ...DISTRICTS.flatMap((d) => [`${d.short}출장마사지`, `${d.short}홈타이`]),
  ]),
).filter((k) => {
  if (variantTarget(k) !== null) return false;
  if (k.includes('출장안마')) return false;
  if (k.includes('홈타이') && k !== '서울홈타이' && !SEOUL_SHORTS.has(k.replace(/홈타이$/, ''))) return false;
  if (['출장마사지', '방문마사지', '선입금없는출장마사지', '판교출장마사지'].includes(k)) return false;
  return true;
}); // 사이트맵 등록 대표 URL + 서울권 25개구 홈타이 URL 연결

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['HealthAndBeautyBusiness', 'LocalBusiness'],
      '@id': 'https://abam.kr/#business',
      name: '아밤 (Abam.kr) — 출장마사지 · 출장홈타이 1위',
      alternateName: ['서울출장마사지', '경기출장마사지', '출장마사지', '출장홈타이', '호텔출장마사지', '아밤', 'Abam.kr', '출장안마'],
      serviceType: ['출장마사지', '출장홈타이', '서울출장마사지', '경기출장마사지', '호텔출장마사지', '홈타이', '출장안마'],
      description: '서울 25개 구 및 경기 전 지역 자택·오피스텔·호텔 30분 내 방문 100% 대면결제 홈케어. 타이 7만원~, 아로마 9만원~, 스페셜 13만원~ 정찰제.',
      url: 'https://abam.kr',
      telephone: '010-7590-2239',
      image: 'https://abam.kr/images/thai.jpg',
      logo: 'https://abam.kr/icon.png',
      priceRange: '70,000원 - 160,000원',
      currenciesAccepted: 'KRW',
      address: {
        '@type': 'PostalAddress',
        addressLocality: '서울특별시·경기도',
        addressRegion: '수도권',
        addressCountry: 'KR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 37.4979,
        longitude: 127.0276,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '19:00',
          closes: '05:00',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: '아밤 출장마사지 정찰제 가격표',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: '정통 타이 힐링 케어 60분', description: '전신 스트레칭 및 뭉친 혈자리 딥 티슈 지압' },
            price: '70000',
            priceCurrency: 'KRW',
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: '정통 타이 힐링 케어 90분 (인기)', description: '머리부터 발끝까지 릴렉싱 지압 집중 케어' },
            price: '100000',
            priceCurrency: 'KRW',
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: '정통 타이 힐링 케어 120분', description: '만성 피로 완벽 해소 2시간 풀코스 전신 테라피' },
            price: '120000',
            priceCurrency: 'KRW',
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: '프리미엄 천연 아로마 테라피 60분', description: '최고급 천연 오일 전신 부드러운 림프 케어' },
            price: '90000',
            priceCurrency: 'KRW',
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: '프리미엄 천연 아로마 테라피 90분 (인기)', description: '피부 보습 및 숙면 유도 집중 힐링 아로마' },
            price: '110000',
            priceCurrency: 'KRW',
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: '프리미엄 천연 아로마 테라피 120분', description: '전신 림프 순환 및 심신 안정 최고급 코스' },
            price: '140000',
            priceCurrency: 'KRW',
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'VIP 로얄 시그니처 콤비네이션 90분 (베스트셀러)', description: '지압 45분 + 아로마 45분 균형 잡힌 황금 밸런스' },
            price: '130000',
            priceCurrency: 'KRW',
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'VIP 로얄 시그니처 콤비네이션 120분 (VIP 명품)', description: '지압 60분 + 아로마 60분 최고급 힐링 2시간' },
            price: '160000',
            priceCurrency: 'KRW',
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '출장마사지 예약 시 선입금이나 예약금이 발생하나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '아밤(Abam.kr)은 어떠한 경우에도 선입금, 예약금, 보증금을 절대 요구하지 않습니다. 전문 기사님 및 관리사님이 고객님의 자택 또는 호텔에 도착 시 100% 대면결제(현금, 계좌이체)하는 대면결제입니다.',
          },
        },
        {
          '@type': 'Question',
          name: '서울 및 경기 지역 예약 시 방문까지 얼마나 걸리나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '서울 전 지역(강남, 마포, 영등포, 송파, 종로 등) 및 경기 주요 신도시(분당, 판교, 일산, 수원, 부천 등) 기준 접수 즉시 배차되어 평균 30분~40분 내에 신속히 방문 드립니다.',
          },
        },
        {
          '@type': 'Question',
          name: '이용 가능한 영업 시간은 어떻게 되나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '매일 저녁 19:00부터 익일 새벽 05:00까지 365일 연중무휴로 야간 집중 출장 배차 서비스를 운영합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '자택이나 호텔 이용 시 준비해야 할 물품이 있나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '고객님께서 따로 준비하실 것은 전혀 없습니다. 관리사님이 최고급 천연 아로마 오일, 1회용 위생 시트, 타월, 매트리스 커버 등 힐링에 필요한 모든 소모품을 직접 지참하여 방문합니다.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: 'https://abam.kr/' },
        { '@type': 'ListItem', position: 2, name: '코스 및 가격안내', item: 'https://abam.kr/#courses' },
        { '@type': 'ListItem', position: 3, name: '서비스 지역', item: 'https://abam.kr/#regions' },
        { '@type': 'ListItem', position: 4, name: '고객 이용후기', item: 'https://abam.kr/#reviews' },
        { '@type': 'ListItem', position: 5, name: '자주 묻는 질문', item: 'https://abam.kr/#faq' },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <AbamLanding c={KO} areaLinks={CORE_AREA_LINKS} />
    </>
  );
}
