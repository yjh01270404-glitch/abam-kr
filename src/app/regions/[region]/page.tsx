import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import AbamBrandLogo from '../../../components/AbamBrandLogo';
import AbamBottomBookingBar from '../../../components/AbamBottomBookingBar';
import RegionLiveStatusBanner from '../../../components/RegionLiveStatusBanner';
import { variantTarget } from '../../../lib/seo-keywords';
import { getDistrictByShort } from '../../../lib/region-data';

export const dynamic = 'force-static';
export const revalidate = 86400;

type RegionSlug = 'seoul' | 'gyeonggi-south' | 'gyeonggi-north' | 'incheon-bucheon';

interface HubConfig {
  slug: RegionSlug;
  name: string;
  badge: string;
  h1: string;
  title: string;
  description: string;
  keywords: string[];
  coverageSummary: string;
  operationHours: string;
  reservationTip: string;
  districts: { name: string; keyword: string; tag: string }[];
  faqs: { q: string; a: string }[];
  sisterHubs: { slug: RegionSlug; name: string }[];
}

const REGION_HUBS: Record<RegionSlug, HubConfig> = {
  'seoul': {
    slug: 'seoul',
    name: '서울 25개 자치구 전지역',
    badge: '100% 대면결제 안심 케어',
    h1: '서울출장마사지 · 서울출장안마 25개 자치구 전역 1:1 방문 케어',
    title: '【서울출장마사지 1위】 서울 25개구 전역 [20대 ACE 총출동] | 100% 대면결제 아름다운밤 [아밤.Abam.kr]',
    description: '서울출장마사지·서울출장안마 1위 아밤(Abam.kr)! 강남·서초·송파·마포·영등포·용산 등 서울 25개 자치구 전역 20대 전문 관리사가 고객님의 자택·호텔로 실시간 도로 교통 및 배차 일정에 맞춰 방문하는 100% 대면결제 프리미엄 1:1 테라피 케어.',
    keywords: ['서울출장마사지', '서울출장안마', '서울출장홈타이', '강남출장마사지', '서초출장마사지', '송파출장마사지', '마포출장마사지', '영등포출장마사지', '용산출장마사지', '출장마사지 1위'],
    coverageSummary: '강남·서초·송파·용산·마포·영등포 등 서울특별시 25개 자치구 전역 1:1 방문 지원',
    operationHours: '매일 18:00 ~ 05:00 운영',
    reservationTip: '희망 시간 1시간 전 예약 권장',
    districts: [
      { name: '강남구', keyword: '강남출장마사지', tag: '테헤란로·역삼·삼성동' },
      { name: '서초구', keyword: '서초출장마사지', tag: '반포·교대·고속터미널' },
      { name: '송파구', keyword: '송파출장마사지', tag: '잠실·문정법조·가락' },
      { name: '마포구', keyword: '마포출장마사지', tag: '홍대·합정·상암DMC' },
      { name: '영등포구', keyword: '영등포출장마사지', tag: '여의도 금융가·당산' },
      { name: '용산구', keyword: '용산출장마사지', tag: '한남동·이태원·용산역' },
      { name: '성동구', keyword: '성동출장마사지', tag: '성수동 카페거리·왕십리' },
      { name: '광진구', keyword: '광진출장마사지', tag: '건대입구·구의·강변' },
      { name: '종로구', keyword: '종로출장마사지', tag: '광화문·인사동 호텔' },
      { name: '중구', keyword: '중구출장마사지', tag: '명동·을지로·시청' },
      { name: '강서구', keyword: '강서출장마사지', tag: '마곡R&D·김포공항' },
      { name: '구로구', keyword: '구로출장마사지', tag: '구로디지털·신도림' },
    ],
    faqs: [
      { q: '서울 전지역 어디든 방문 관리가 가능한가요?', a: '네, 아밤은 서울 25개 자치구 전역 고객님의 자택, 아파트, 오피스텔, 호텔로 방문 관리를 제공합니다. 실시간 도로 교통 상황과 배차 일정에 따라 유동적이므로, 희망 시간 1시간 전 예약해 주시면 가장 수월합니다.' },
      { q: '서울 시내 호텔이나 모텔 투숙 중에도 이용할 수 있나요?', a: '물론입니다. 서울 전역 비즈니스호텔 및 부티크 호텔에서 편리하게 이용하실 수 있습니다. 호텔 보안 및 고객 안심을 위해 1층 로비에서 운전기사를 만나 결제 후 관리사와 함께 객실로 이동합니다.' },
      { q: '선입금이나 예약금을 요구하지 않나요?', a: '아밤은 100% 대면결제 원칙을 철저히 준수합니다. 관리사가 고객님 문 앞에 도착하여 대면하기 전까지 예약금, 출발비 등을 절대 요구하지 않습니다.' },
      { q: '서울 심야 시간대에도 예약이 가능한가요?', a: '영업시간은 매일 저녁 18:00부터 익일 새벽 05:00까지 연중무휴로 운영됩니다.' },
    ],
    sisterHubs: [
      { slug: 'gyeonggi-south', name: '경기 남부 (수원·분당·평택)' },
      { slug: 'gyeonggi-north', name: '경기 북부 (일산·파주·남양주)' },
      { slug: 'incheon-bucheon', name: '인천·부천 권역' },
    ],
  },
  'gyeonggi-south': {
    slug: 'gyeonggi-south',
    name: '경기 남부 지역 (수원·분당·평택)',
    badge: '100% 대면결제 안심 케어',
    h1: '경기남부 출장마사지 (수원·분당·성남·화성·동탄·평택·용인)',
    title: '【경기남부 출장마사지 1위】 수원·성남·분당·화성·동탄·평택 [20대 ACE] | 아름다운밤 [아밤.Abam.kr]',
    description: '경기남부 출장마사지·출장안마 1위 아밤(Abam.kr)! 수원, 분당, 판교, 화성 동탄, 평택, 용인, 안양 전역 20대 전문 관리사가 자택 및 호텔로 실시간 교통과 배차 동선에 맞춰 방문하는 100% 대면결제 안심 테라피.',
    keywords: ['경기출장마사지', '수원출장마사지', '분당출장마사지', '판교출장마사지', '동탄출장마사지', '화성출장마사지', '평택출장마사지', '용인출장마사지', '안양출장마사지'],
    coverageSummary: '수원·분당·판교·성남·동탄·화성·평택·용인·안양·안산·시흥 전역 커버',
    operationHours: '매일 18:00 ~ 05:00 운영',
    reservationTip: '희망 시간 1시간 전 예약 권장',
    districts: [
      { name: '수원시', keyword: '수원출장마사지', tag: '인계동·영통·광교신도시' },
      { name: '성남/분당', keyword: '분당출장마사지', tag: '판교테크노·정자·서현' },
      { name: '화성/동탄', keyword: '동탄출장마사지', tag: '동탄 1·2신도시·반월' },
      { name: '평택시', keyword: '평택출장마사지', tag: '고덕국제화·송탄·평택역' },
      { name: '용인시', keyword: '용인출장마사지', tag: '수지구·기흥구·동백' },
      { name: '안양시', keyword: '안양출장마사지', tag: '평촌스마트스퀘어·범계' },
      { name: '안산시', keyword: '안산출장마사지', tag: '중앙동·고잔신도시·선부' },
      { name: '시흥시', keyword: '시흥출장마사지', tag: '배곧신도시·정왕·은계' },
      { name: '광명시', keyword: '광명출장마사지', tag: '철산·KTX광명역·일직' },
    ],
    faqs: [
      { q: '판교 테크노밸리나 광교 신도시 오피스텔도 방문 가능한가요?', a: '네, 판교, 분당 정자, 광교, 동탄 신도시 등 경기 남부 주요 거점 어디든 방문 관리가 가능합니다. 실시간 고속화도로 교통량에 따라 소요 시간이 달라지므로 여유 있는 문의를 권장해 드립니다.' },
      { q: '평택 고덕 신도시 및 평택역 인근 방문이 가능한가요?', a: '네, 평택 고덕 삼성전자 캠퍼스 및 송탄, 평택역 일대 자택과 호텔로 방문 관리를 진행해 드립니다.' },
    ],
    sisterHubs: [
      { slug: 'seoul', name: '서울 25개 자치구 전지역' },
      { slug: 'gyeonggi-north', name: '경기 북부 (일산·파주·남양주)' },
      { slug: 'incheon-bucheon', name: '인천·부천 권역' },
    ],
  },
  'gyeonggi-north': {
    slug: 'gyeonggi-north',
    name: '경기 북부 지역 (일산·파주·남양주)',
    badge: '100% 대면결제 안심 케어',
    h1: '경기북부 출장마사지 (고양·일산·파주·의정부·남양주·구리)',
    title: '【경기북부 출장마사지 1위】 고양·일산·파주·의정부·남양주 [20대 ACE] | 아름다운밤 [아밤.Abam.kr]',
    description: '경기북부 출장마사지·출장안마 1위 아밤(Abam.kr)! 고양, 일산 킨텍스, 파주 운정, 의정부, 남양주 다산, 구리 전역 20대 전문 관리사의 1:1 방문 홈케어. 100% 대면결제.',
    keywords: ['경기북부출장마사지', '일산출장마사지', '고양출장마사지', '파주출장마사지', '의정부출장마사지', '남양주출장마사지', '구리출장마사지'],
    coverageSummary: '고양·일산·파주·의정부·남양주·구리·양주 전역 커버',
    operationHours: '매일 18:00 ~ 05:00 운영',
    reservationTip: '희망 시간 1시간 전 예약 권장',
    districts: [
      { name: '고양/일산', keyword: '일산출장마사지', tag: '킨텍스·정발산·백석·주엽' },
      { name: '파주시', keyword: '파주출장마사지', tag: '운정신도시·금촌·문산' },
      { name: '의정부시', keyword: '의정부출장마사지', tag: '의정부역·민락2지구·금오' },
      { name: '남양주시', keyword: '남양주출장마사지', tag: '다산신도시·별내·호평' },
      { name: '구리시', keyword: '구리출장마사지', tag: '구리역·수택동·갈매' },
    ],
    faqs: [
      { q: '일산 킨텍스 행사 출장객 호텔 방문이 가능한가요?', a: '네, 킨텍스 주변 호텔 및 레지던스에서 피로를 풀고자 하시는 출장객분들의 이용률이 높습니다. 100% 대면결제로 안심 예약하실 수 있습니다.' },
      { q: '파주 운정 및 남양주 다산 신도시도 방문되나요?', a: '네, 신도시 아파트 단지 및 오피스텔 어디든 자택 방문이 원활하게 지원됩니다.' },
    ],
    sisterHubs: [
      { slug: 'seoul', name: '서울 25개 자치구 전지역' },
      { slug: 'gyeonggi-south', name: '경기 남부 (수원·분당·평택)' },
      { slug: 'incheon-bucheon', name: '인천·부천 권역' },
    ],
  },
  'incheon-bucheon': {
    slug: 'incheon-bucheon',
    name: '인천·부천 권역 안내',
    badge: '100% 대면결제 안심 케어',
    h1: '인천·부천 출장마사지 (부평·송도·청라·구월·부천 전역)',
    title: '【인천·부천 출장마사지 1위】 부평·송도·청라·부천 전역 [20대 ACE] | 아름다운밤 [아밤.Abam.kr]',
    description: '인천·부천 출장마사지·출장안마 1위 아밤(Abam.kr)! 부평, 송도국제도시, 청라, 남동구 구월동, 부천 신중동 전역 20대 전문 관리사가 자택 및 호텔로 실시간 배차 일정에 맞춰 방문하는 100% 대면결제 프리미엄 테라피.',
    keywords: ['인천출장마사지', '부천출장마사지', '부평출장마사지', '송도출장마사지', '청라출장마사지', '구월동출장마사지'],
    coverageSummary: '부평·송도·청라·구월·연수·계양 및 부천 중동·상동 전역 커버',
    operationHours: '매일 18:00 ~ 05:00 운영',
    reservationTip: '희망 시간 1시간 전 예약 권장',
    districts: [
      { name: '인천 부평구', keyword: '부평출장마사지', tag: '부평역·테마거리·갈산' },
      { name: '송도국제도시', keyword: '송도출장마사지', tag: '센트럴파크·컨벤시아 호텔' },
      { name: '청라국제도시', keyword: '청라출장마사지', tag: '커낼웨이·호수공원 오피스텔' },
      { name: '인천 남동구', keyword: '구월동출장마사지', tag: '구월동 로데오·논현' },
      { name: '부천시', keyword: '부천출장마사지', tag: '신중동역·상동역·부천역' },
    ],
    faqs: [
      { q: '송도 특급호텔 및 오피스텔 투숙객도 예약 가능한가요?', a: '네, 송도 센트럴파크 일대 호텔 및 랜드마크시티 오피스텔 모두 방문 접수가 가능합니다.' },
      { q: '부천 전역 대면결제 방식으로 진행되나요?', a: '네, 신중동, 상동, 역곡 등 부천 전역 관리사가 문 앞에 도착하여 대면 후 결제하는 100% 안심 시스템입니다.' },
    ],
    sisterHubs: [
      { slug: 'seoul', name: '서울 25개 자치구 전지역' },
      { slug: 'gyeonggi-south', name: '경기 남부 (수원·분당·평택)' },
      { slug: 'gyeonggi-north', name: '경기 북부 (일산·파주·남양주)' },
    ],
  },
};

export function generateStaticParams() {
  return [
    { region: 'seoul' },
    { region: 'gyeonggi-south' },
    { region: 'gyeonggi-north' },
    { region: 'incheon-bucheon' },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }): Promise<Metadata> {
  const { region } = await params;
  const hub = REGION_HUBS[region as RegionSlug];
  if (!hub) return { title: '지역 허브 | 아밤' };

  return {
    title: { absolute: hub.title },
    description: hub.description,
    keywords: hub.keywords,
    alternates: {
      canonical: `https://abam.kr/regions/${hub.slug}`,
    },
    openGraph: {
      title: hub.title,
      description: hub.description,
      url: `https://abam.kr/regions/${hub.slug}`,
      siteName: '아름다운밤 [아밤.Abam.kr]',
      locale: 'ko_KR',
      type: 'website',
    },
  };
}

export default async function RegionHubPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const hub = REGION_HUBS[region as RegionSlug];
  if (!hub) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: 'https://abam.kr' },
          { '@type': 'ListItem', position: 2, name: '서비스 권역 허브', item: 'https://abam.kr/keywords' },
          { '@type': 'ListItem', position: 3, name: hub.name, item: `https://abam.kr/regions/${hub.slug}` },
        ],
      },
      {
        '@type': ['HealthAndBeautyBusiness', 'LocalBusiness'],
        '@id': `https://abam.kr/regions/${hub.slug}#business`,
        name: `${hub.name} - 아름다운밤 [아밤.Abam.kr]`,
        description: hub.description,
        url: `https://abam.kr/regions/${hub.slug}`,
        telephone: '010-6607-2239',
        priceRange: '80,000원 - 160,000원',
        areaServed: hub.districts.map((d) => ({ '@type': 'Place', name: d.name })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: hub.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div style={{ minHeight: '100vh', background: '#080c16', color: '#ffffff', fontFamily: '-apple-system, BlinkMacSystemFont, "Pretendard", sans-serif' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 헤더 */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(8,12,22,0.96)', backdropFilter: 'blur(14px)', borderBottom: '1px solid #1e293b' }}>
        <div className="abam-sub-header-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <AbamBrandLogo size="header" />
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Link href="/guide" style={{ fontSize: '13px', color: '#cbd5e1', textDecoration: 'none', padding: '6px 11px', background: '#141c2e', borderRadius: '8px', border: '1px solid #28354d' }}>이용가이드</Link>
            <Link href="/keywords" style={{ fontSize: '13px', color: '#cbd5e1', textDecoration: 'none', padding: '6px 11px', background: '#141c2e', borderRadius: '8px', border: '1px solid #28354d' }}>전체 지역</Link>
            <Link href="/" style={{ fontSize: '13px', color: '#080c16', fontWeight: 900, textDecoration: 'none', padding: '6px 12px', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', borderRadius: '8px' }}>메인홈</Link>
          </div>
        </div>
      </header>

      {/* 실시간 배차/예약 상단 배너 (KST 자동 반영) */}
      <RegionLiveStatusBanner hubName={hub.name} />

      {/* 메인 컨테이너 (PC 1180px 다단 레이아웃 / 모바일 1단 레이아웃) */}
      <main className="abam-sub-container">
        {/* 브레드크럼 */}
        <nav aria-label="breadcrumb" style={{ marginBottom: '16px', fontSize: '12.5px', color: '#94a3b8' }}>
          <Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>홈</Link> ›{' '}
          <Link href="/keywords" style={{ color: '#94a3b8', textDecoration: 'none' }}>서비스 지역 디렉토리</Link> ›{' '}
          <span style={{ color: '#eec14b', fontWeight: 800 }}>{hub.name}</span>
        </nav>

        {/* PC 2컬럼 / 모바일 1컬럼 히어로 섹션 */}
        <section className="abam-sub-hero-2col" style={{ background: 'linear-gradient(180deg, #0f1626 0%, #0b101d 100%)', border: '1px solid #1e293b', borderRadius: '18px', padding: '28px 24px', marginBottom: '32px', boxShadow: '0 16px 40px rgba(0,0,0,0.45)' }}>
          {/* 좌측: 권역 헤드라인 & 3대 핵심 지표 */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(238, 193, 75, 0.14)', border: '1px solid rgba(238, 193, 75, 0.38)', color: '#fde047', fontSize: '12.5px', fontWeight: 800, padding: '5px 13px', borderRadius: '999px', marginBottom: '14px' }}>
                <span>🛡️</span>
                <span>{hub.badge}</span>
              </div>
              <h1 style={{ fontSize: 'clamp(22px, 2.5vw, 31px)', fontWeight: 900, lineHeight: 1.32, color: '#ffffff', margin: '0 0 14px', wordBreak: 'keep-all' }}>
                {hub.h1}
              </h1>
              <p style={{ fontSize: '14.5px', color: '#cbd5e1', lineHeight: 1.72, margin: '0 0 22px', wordBreak: 'keep-all' }}>
                {hub.description}
              </p>
            </div>

            <div className="abam-sub-grid-3col" style={{ gap: '10px' }}>
              <div style={{ background: '#141d31', padding: '13px 14px', borderRadius: '12px', border: '1px solid #263552' }}>
                <div style={{ fontSize: '11.5px', color: '#94a3b8', marginBottom: '3px' }}>공식 운영 시간</div>
                <div style={{ fontSize: '14px', fontWeight: 900, color: '#eec14b' }}>{hub.operationHours}</div>
              </div>
              <div style={{ background: '#141d31', padding: '13px 14px', borderRadius: '12px', border: '1px solid #263552' }}>
                <div style={{ fontSize: '11.5px', color: '#94a3b8', marginBottom: '3px' }}>예약 골든타임</div>
                <div style={{ fontSize: '14px', fontWeight: 900, color: '#fde68a' }}>{hub.reservationTip}</div>
              </div>
              <div style={{ background: '#141d31', padding: '13px 14px', borderRadius: '12px', border: '1px solid #263552' }}>
                <div style={{ fontSize: '11.5px', color: '#94a3b8', marginBottom: '3px' }}>결제 안전 원칙</div>
                <div style={{ fontSize: '14px', fontWeight: 900, color: '#34d399' }}>선입금 0원 · 100% 대면결제</div>
              </div>
            </div>
          </div>

          {/* 우측: 공식 안심 인증 & 즉시 예약 컨시어지 카드 */}
          <div style={{ background: '#0b1120', border: '1.5px solid rgba(238, 193, 75, 0.38)', borderRadius: '16px', padding: '22px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px', paddingBottom: '12px', borderBottom: '1px solid #1e293b', marginBottom: '12px' }}>
                <span style={{ fontSize: '13.5px', fontWeight: 900, color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span>👑</span> 공식 실시간 배차 구역
                </span>
                <span style={{ background: 'rgba(16,185,129,0.18)', border: '1px solid rgba(52,211,153,0.45)', color: '#6ee7b7', fontSize: '11px', fontWeight: 900, padding: '3px 8px', borderRadius: '999px' }}>
                  선입금 사기 0건 보증
                </span>
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>24시간 안내 직통 예약센터</div>
              <div style={{ fontSize: '25px', fontWeight: 900, color: '#eec14b', letterSpacing: '-0.02em', marginBottom: '10px' }}>010-6607-2239</div>
              <p style={{ fontSize: '12.5px', color: '#cbd5e1', margin: 0, lineHeight: 1.6, wordBreak: 'keep-all' }}>
                예약금·출장비·심야할증 0원 정찰제. 자택 문 앞 대면결제 또는 <strong>호텔·모텔 1층 로비 운전기사 픽업</strong>으로 안전하게 이용하세요.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                data-abam-open-modal="true"
                style={{
                  height: '50px',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)',
                  color: '#080C16',
                  borderRadius: '11px',
                  border: 'none',
                  fontWeight: 900,
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(238, 193, 75, 0.35)',
                }}
              >
                <span>💬</span>
                <span>문자 간편예약 양식 열기</span>
              </button>
              <a
                href="tel:01066072239"
                style={{
                  height: '48px',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  border: '1px solid #34d399',
                  color: '#ffffff',
                  borderRadius: '11px',
                  fontWeight: 900,
                  fontSize: '14.5px',
                  textDecoration: 'none',
                  boxShadow: '0 4px 16px rgba(16, 185, 129, 0.3)',
                }}
              >
                <span>📞</span>
                <span>010-6607-2239 전화 즉시예약</span>
              </a>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <a
                  href="/vcard"
                  download="Abam-HomeCare-01066072239.vcf"
                  style={{
                    height: '40px',
                    borderRadius: '9px',
                    border: '1px solid rgba(96,165,250,0.45)',
                    background: 'rgba(30,58,138,0.32)',
                    color: '#93c5fd',
                    fontWeight: 800,
                    fontSize: '12px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  📱 연락처 1초저장
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 세부 자치구/지역별 안내 (PC 4열 / 태블릿 2열 / 모바일 1열) */}
        <section style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 900, color: '#ffffff', margin: 0, borderLeft: '4px solid #eec14b', paddingLeft: '12px' }}>
              {hub.name} 세부 거점 안내 ({hub.districts.length}개 핵심 권역)
            </h2>
            <span style={{ fontSize: '12.5px', color: '#94a3b8' }}>클릭 시 해당 지역 전용 배차·코스 안내로 이동합니다</span>
          </div>
          <div className="abam-sub-grid-4col">
            {hub.districts.map((d) => (
              <Link
                key={d.name}
                href={`/seo/${encodeURIComponent(d.keyword)}`}
                style={{
                  textDecoration: 'none',
                  background: '#0f1626',
                  border: '1px solid #1e293b',
                  borderRadius: '14px',
                  padding: '18px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '16px', fontWeight: 900, color: '#fde047' }}>{d.name}</span>
                    <span style={{ fontSize: '11px', color: '#34d399', fontWeight: 800, background: 'rgba(16,185,129,0.12)', padding: '2px 7px', borderRadius: '999px' }}>즉시배차</span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.5 }}>{d.tag}</div>
                </div>
                <div style={{ fontSize: '12.5px', color: '#eec14b', paddingTop: '8px', borderTop: '1px solid rgba(30,41,59,0.8)', fontWeight: 800 }}>
                  {d.keyword} 상세 보기 →
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 지역별 상세 안내 (실제 생활권·역·숙박 환경 / 지역마다 고유 데이터) */}
        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 900, color: '#ffffff', marginBottom: '8px', borderLeft: '4px solid #eec14b', paddingLeft: '12px' }}>
            {hub.name} 지역별 생활권 · 교통 · 숙박 환경 안내
          </h2>
          <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.7, margin: '0 0 16px', wordBreak: 'keep-all' }}>
            지역마다 주거 형태와 숙박 환경, 이동 시간이 다릅니다. 아래는 지역별 주요 생활권과 가까운 역, 숙박 환경, 평균 방문 소요 시간입니다. 소요 시간은 평상시 기준이며 도로 상황에 따라 달라질 수 있어 예약 시 담당자가 현재 기준으로 다시 안내합니다.
          </p>
          <div className="abam-sub-grid-2col">
            {hub.districts.map((d) => {
              const info = getDistrictByShort(d.keyword.replace('출장마사지', ''));
              if (!info) return null;
              const firstPara = info.local?.intro ? info.local.intro.split('\n')[0] : '';
              return (
                <article key={d.keyword} style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '14px', padding: '18px 16px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 900, color: '#fde047', margin: '0 0 8px' }}>{d.name} 출장마사지 이용 안내</h3>
                  {firstPara && (
                    <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: 1.72, margin: '0 0 10px', wordBreak: 'keep-all' }}>{firstPara}</p>
                  )}
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.75 }}>
                    <li><strong>주요 생활권</strong>: {info.areas.join(', ')}</li>
                    <li><strong>가까운 역</strong>: {info.stations.join(', ')}</li>
                    <li><strong>숙박·주거 환경</strong>: {info.stay}</li>
                    <li><strong>이용 특성</strong>: {info.note}</li>
                    <li><strong>평균 방문 소요</strong>: {info.eta}</li>
                    {info.local?.landmarks?.length ? (
                      <li><strong>주변 랜드마크</strong>: {info.local.landmarks.slice(0, 4).join(', ')}</li>
                    ) : null}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* FAQ 영역 (PC 2열 카드 / 모바일 1열) */}
        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 900, color: '#ffffff', marginBottom: '16px', borderLeft: '4px solid #eec14b', paddingLeft: '12px' }}>
            {hub.name} 자주 묻는 질문 (FAQ)
          </h2>
          <div className="abam-sub-grid-2col">
            {hub.faqs.map((f, i) => (
              <div key={i} style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '14px', padding: '20px 18px' }}>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#fde047', marginBottom: '8px', lineHeight: 1.45 }}>Q. {f.q}</div>
                <div style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.7, wordBreak: 'keep-all' }}>A. {f.a}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 정찰 코스 안내 & 서울·수도권 전 거점 한눈에 보기 (내부 링크 밀도 및 정보성 강화) */}
        <section style={{ marginBottom: '32px', background: '#0f1626', border: '1px solid #1e293b', borderRadius: '14px', padding: '22px 20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff', margin: '0 0 12px', borderLeft: '4px solid #eec14b', paddingLeft: '12px' }}>
            {hub.name} 공식 정찰 요금 &amp; 100% 후불 대면결제 원칙
          </h2>
          <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.75, margin: '0 0 14px', wordBreak: 'keep-all' }}>
            아밤(Abam.kr)은 {hub.name} 전역 어디든 추가 출장비·심야할증·선입금 예약금 없이 20~35분 내 1:1 방문 케어를 제공합니다. <strong>A코스(로얄 타이)</strong> 60분 8만 · 90분 10만 · 120분 12만, <strong>B코스(힐링 아로마)</strong> 60분 9만 · 90분 11만 · 120분 14만, <strong>C코스(스페셜 건식타이+아로마)</strong> 90분 12만 · 120분 16만 정찰제입니다.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
            {[
              '강남출장마사지', '서초출장마사지', '송파출장마사지', '강동출장마사지', '마포출장마사지',
              '용산출장마사지', '영등포출장마사지', '성동출장마사지', '광진출장마사지',
              '동작출장마사지', '관악출장마사지', '서대문출장마사지', '은평출장마사지', '종로출장마사지',
              '중구출장마사지', '동대문출장마사지', '성북출장마사지', '강북출장마사지', '도봉출장마사지',
              '노원출장마사지', '중랑출장마사지', '강서출장마사지', '양천출장마사지', '구로출장마사지', '금천출장마사지',
            ].filter((kw) => variantTarget(kw) === null).map((kw) => (
              <Link
                key={kw}
                href={`/seo/${encodeURIComponent(kw)}`}
                style={{ fontSize: '12px', color: '#fde68a', background: '#162038', border: '1px solid #2b3a58', borderRadius: '999px', padding: '5px 11px', textDecoration: 'none', fontWeight: 700 }}
              >
                {kw}
              </Link>
            ))}
          </div>
          <div style={{ fontSize: '13px', fontWeight: 800, color: '#94a3b8', marginBottom: '8px' }}>
            주요 5성급 호텔 · 상권 · 홈타이 인기 가이드
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[
              '서울출장마사지', '호텔출장마사지', '출장마사지가격표', '심야출장마사지', '대면결제출장마사지',
              '콘래드호텔출장마사지', '신라호텔출장마사지',
              '조선팰리스출장마사지', '시그니엘출장마사지', '수원출장마사지', '분당출장마사지',
              '일산출장마사지', '동탄출장마사지', '송도출장마사지', '부천출장마사지',
            ].filter((kw) => variantTarget(kw) === null).map((kw) => (
              <Link
                key={kw}
                href={`/seo/${encodeURIComponent(kw)}`}
                style={{ fontSize: '12px', color: '#cbd5e1', background: '#11192c', border: '1px solid #24324d', borderRadius: '999px', padding: '5px 11px', textDecoration: 'none', fontWeight: 600 }}
              >
                {kw}
              </Link>
            ))}
          </div>
        </section>

        {/* 다른 지역 안내 바로가기 */}
        <section style={{ padding: '22px 20px', background: '#0f1626', border: '1px solid #1e293b', borderRadius: '14px' }}>
          <div style={{ fontSize: '15px', fontWeight: 900, color: '#ffffff', marginBottom: '12px' }}>수도권 인접 권역 허브 바로가기</div>
          <div className="abam-sub-grid-3col" style={{ gap: '10px' }}>
            {hub.sisterHubs.map((s) => (
              <Link
                key={s.slug}
                href={`/regions/${s.slug}`}
                style={{
                  fontSize: '13.5px',
                  color: '#e2e8f0',
                  fontWeight: 700,
                  textDecoration: 'none',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  background: '#141d31',
                  border: '1px solid #28354d',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>{s.name}</span>
                <span style={{ color: '#eec14b', fontWeight: 900 }}>→</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* 실시간 하단 고정 전화/문자 예약 바 (모바일 하단바 + PC 플로팅 독) */}
      <AbamBottomBookingBar regionHint={hub.name} smsMessage={`안녕하세요, 아밤 ${hub.name} 예약 문의드립니다. 지금 방문 가능한가요?`} />
    </div>
  );
}
