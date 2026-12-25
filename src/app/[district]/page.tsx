import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AbamBrandLogo from '../../components/AbamBrandLogo';
import AbamBottomBookingBar from '../../components/AbamBottomBookingBar';
import RegionLiveStatusBanner from '../../components/RegionLiveStatusBanner';
import { DISTRICTS } from '../../lib/region-data';
import { LOCAL_GUIDES } from '../../lib/region-local';
import { findGeoLocation } from '../../lib/geo-coords';
import {
  SEOUL_DISTRICT_ROUTES,
  SEOUL_DISTRICT_BY_SLUG,
} from '../../lib/seoul-district-routes';

export const dynamic = 'force-static';
export const revalidate = 86400;
export const dynamicParams = false;

const SITE_URL = 'https://abam.kr';
const PHONE_NUM = '010-7590-2239';
const PHONE_TEL = 'tel:010-7590-2239';

type Props = { params: Promise<{ district: string }> };

function resolveDistrictData(slug: string) {
  const route = SEOUL_DISTRICT_BY_SLUG[slug];
  if (!route) return null;
  const info = DISTRICTS.find((d) => d.gu === route.gu && !d.city);
  if (!info) return null;
  const local = LOCAL_GUIDES[route.gu];
  return { route, info, local };
}

export function generateStaticParams() {
  return SEOUL_DISTRICT_ROUTES.map((r) => ({ district: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { district: slug } = await params;
  const resolved = resolveDistrictData(slug);
  if (!resolved) return {};

  const { route, info } = resolved;
  const canonicalUrl = `${SITE_URL}/${slug}`;
  const areasList = info.areas.slice(0, 4).join(', ');
  const geo = findGeoLocation(`${info.short}출장마사지`);
  const ogImageUrl = `${SITE_URL}${route.heroImage}`;

  const title = `${info.short}출장마사지 | ${info.gu} 20대 전문 홈타이 · 출장안마`;
  const description = `${info.short}출장마사지는 ${areasList} 등 ${info.gu} 전 지역 ${info.eta} 빠른 방문이 가능한 아밤 홈타이 20대 전문 100% 대면결제 케어입니다. ${info.stay} 맞춤 방문.`;

  return {
    title: { absolute: title },
    description,
    keywords: [
      `${info.short}출장마사지`,
      `${info.short}출장안마`,
      `${info.short}홈타이`,
      `${info.gu}출장마사지`,
      ...info.areas.slice(0, 4).map((a) => `${a}출장마사지`),
      ...info.stations.slice(0, 3).map((s) => `${s}출장마사지`),
      '아밤 홈타이',
      '아름다운밤 홈타이',
    ].join(', '),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      siteName: '아름다운밤 홈타이',
      locale: 'ko_KR',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 628,
          alt: `${info.short}출장마사지 아밤 홈타이 ${info.gu} 20대 전문`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
    other: {
      'geo.region': geo.region,
      'geo.placename': `서울특별시 ${info.gu}`,
      'geo.position': `${geo.lat};${geo.lng}`,
      ICBM: `${geo.lat}, ${geo.lng}`,
    },
  };
}

const COURSES = [
  {
    name: 'A코스 건식타이',
    desc: '오일 없는 깊은 압의 전신 지압과 스트레칭으로 뭉친 어깨·허리 피로를 시원하게 이완합니다.',
    prices: [
      { time: '60분', price: '80,000원' },
      { time: '90분', price: '100,000원', best: true },
      { time: '120분', price: '120,000원' },
    ],
  },
  {
    name: 'B코스 힐링아로마',
    desc: '최고급 천연 에센셜 오일을 사용한 부드러운 전신 케어로 림프 순환과 깊은 숙면을 돕습니다.',
    featured: true,
    prices: [
      { time: '60분', price: '90,000원' },
      { time: '90분', price: '110,000원', best: true },
      { time: '120분', price: '140,000원' },
    ],
  },
  {
    name: 'C코스 건식타이+힐링아로마',
    desc: '전반 건식 지압으로 속근육을 풀고 후반 따뜻한 아로마 스웨디시로 마무리하는 인기 복합 코스입니다.',
    prices: [
      { time: '90분', price: '120,000원', best: true },
      { time: '120분', price: '160,000원' },
    ],
  },
];

export default async function SeoulDistrictPage({ params }: Props) {
  const { district: slug } = await params;
  const resolved = resolveDistrictData(slug);
  if (!resolved) notFound();

  const { route, info, local } = resolved;
  const canonicalUrl = `${SITE_URL}/${slug}`;
  const geo = findGeoLocation(`${info.short}출장마사지`);
  const smsHref = `sms:01075902239?body=${encodeURIComponent(`안녕하세요, ${info.gu} 홈케어 예약 문의드립니다.`)}`;
  const introParagraphs = local ? local.intro.split('\n').filter(Boolean) : [];

  const faqs = [
    {
      q: `${info.gu}(${info.areas.slice(0, 3).join('·')}) 전 지역 방문까지 얼마나 걸리나요?`,
      a: `${info.stations.slice(0, 3).join('·')} 등 ${info.gu} 주요 거점 상주 배차로 예약 확정 후 평균 ${info.eta} 내 신속히 방문합니다.`,
    },
    {
      q: '선입금이나 예약금을 요구하나요?',
      a: '아닙니다. 아밤 홈타이(아름다운밤 홈타이)는 선입금·예약금·출발비 0원의 100% 대면결제만 운영합니다. 관리사 도착 후 현장에서 결제하시면 됩니다.',
    },
    {
      q: `${info.gu} 내 호텔·오피스텔·자택 어디든 이용할 수 있나요?`,
      a: `네, ${info.gu} 전역의 ${info.stay} 등 모든 실내 공간에서 1:1 프라이빗하게 이용하실 수 있습니다.`,
    },
    {
      q: '영업시간과 결제 수단은 어떻게 되나요?',
      a: '매일 저녁 19:00부터 익일 새벽 05:00까지 연중무휴 운영하며, 현금·계좌이체·카드 결제가 모두 가능합니다.',
    },
  ];

  const neighborLinks = route.neighbors.map((nSlug) => {
    if (nSlug === 'gangnam') return { slug: 'gangnam', label: '강남출장마사지 (강남구)' };
    const nRoute = SEOUL_DISTRICT_BY_SLUG[nSlug];
    const nInfo = nRoute ? DISTRICTS.find((d) => d.gu === nRoute.gu && !d.city) : undefined;
    return {
      slug: nSlug,
      label: nInfo ? `${nInfo.short}출장마사지 (${nInfo.gu})` : nSlug,
    };
  });

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      name: `${info.short}출장마사지 | ${info.gu} 20대 전문 홈타이 · 출장안마`,
      description: `${info.short}출장마사지는 ${info.areas.slice(0, 4).join(', ')} 등 ${info.gu} 전 지역 ${info.eta} 빠른 방문이 가능한 아밤 홈타이 20대 전문 100% 대면결제 케어입니다.`,
      url: canonicalUrl,
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '아름다운밤 홈타이', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: `${info.short}출장마사지`, item: canonicalUrl },
        ],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': ['HealthAndBeautyBusiness', 'LocalBusiness'],
      '@id': `${canonicalUrl}#business`,
      name: `아밤 홈타이 — ${info.gu} 전문`,
      alternateName: [`${info.short}출장마사지`, `${info.short}홈타이`, `${info.short}출장안마`, '아름다운밤 홈타이'],
      description: `${info.areas.join('·')} 등 ${info.gu} 전 지역 ${info.eta} 방문, 20대 전문 관리사 1:1 프라이빗 대면결제 홈케어.`,
      url: canonicalUrl,
      image: `${SITE_URL}${route.heroImage}`,
      telephone: PHONE_NUM,
      geo: { '@type': 'GeoCoordinates', latitude: geo.lat, longitude: geo.lng },
      areaServed: [
        { '@type': 'AdministrativeArea', name: `서울특별시 ${info.gu}` },
        ...info.areas.map((a) => ({ '@type': 'AdministrativeArea', name: a })),
        ...info.stations.map((s) => ({ '@type': 'Place', name: `${s} 인근` })),
      ],
      priceRange: '₩80,000 - ₩160,000',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '19:00',
        closes: '05:00',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#080c16', color: '#f8fafc', fontFamily: '-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", "Pretendard", sans-serif', WebkitFontSmoothing: 'antialiased' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header style={{ background: 'rgba(8,12,22,0.96)', backdropFilter: 'blur(14px)', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="abam-sub-header-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <AbamBrandLogo size="header" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Link href="/guide" style={{ fontSize: '12.5px', color: '#cbd5e1', fontWeight: 700, textDecoration: 'none', padding: '6px 10px', borderRadius: '8px', backgroundColor: '#141c2e', border: '1px solid #28354d' }}>
              이용가이드
            </Link>
            <Link href="/regions/seoul" style={{ fontSize: '12.5px', color: '#cbd5e1', fontWeight: 700, textDecoration: 'none', padding: '6px 10px', borderRadius: '8px', backgroundColor: '#141c2e', border: '1px solid #28354d' }}>
              서울25개구
            </Link>
            <Link href="/" style={{ fontSize: '12.5px', color: '#080c16', fontWeight: 900, textDecoration: 'none', padding: '6px 12px', borderRadius: '8px', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)' }}>
              메인홈
            </Link>
          </div>
        </div>
      </header>

      <RegionLiveStatusBanner hubName={`${info.gu} 전문 (${info.areas.slice(0, 4).join('·')})`} />

      <main className="abam-sub-container">
        <nav aria-label="breadcrumb" style={{ marginBottom: '16px' }}>
          <ol style={{ display: 'flex', gap: '6px', listStyle: 'none', margin: 0, padding: 0, fontSize: '12.5px', color: '#94a3b8', flexWrap: 'wrap' }}>
            <li><Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>아름다운밤 홈타이</Link></li>
            <li>›</li>
            <li style={{ color: '#eec14b', fontWeight: 800 }}>{info.short}출장마사지 ({info.gu})</li>
          </ol>
        </nav>

        <section className="abam-sub-hero-2col" style={{ marginBottom: '28px' }}>
          <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid #1e293b', background: '#0f1626', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 16px 40px rgba(0,0,0,0.45)' }}>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', minHeight: '220px', background: '#0b1120' }}>
              <Image
                src={route.heroImage}
                alt={`${info.short}출장마사지 아밤 홈타이 ${info.gu} 20대 전문`}
                fill
                sizes="(max-width: 1023px) 100vw, 640px"
                style={{ objectFit: 'cover', objectPosition: 'center 25%' }}
                priority
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,22,0.95) 0%, rgba(8,12,22,0.35) 60%, transparent 100%)' }} />
              <div style={{ position: 'absolute', top: '14px', left: '16px', display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(8,12,22,0.86)', border: '1px solid rgba(238,193,75,0.45)', borderRadius: '999px', padding: '5px 12px', fontSize: '11.5px', fontWeight: 800, color: '#eec14b' }}>
                <span>{info.gu} 전담 배차 · 100% 대면결제</span>
              </div>
              <div style={{ position: 'absolute', bottom: '16px', left: '18px', right: '18px', color: '#ffffff' }}>
                <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#fde047', marginBottom: '4px' }}>
                  {info.areas.slice(0, 5).join(' · ')} 평균 {info.eta} 방문
                </div>
                <h1 style={{ fontSize: 'clamp(20px, 2.3vw, 28px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.3, margin: 0, color: '#ffffff', wordBreak: 'keep-all' }}>
                  {info.short}출장마사지 | {info.gu} 20대 전문 홈타이 · 출장안마
                </h1>
              </div>
            </div>

            <div style={{ padding: '16px 18px', background: '#0f1626', borderTop: '1px solid #1e293b', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between', fontSize: '12.5px', color: '#cbd5e1' }}>
              <span>평균 {info.eta} 신속 도착</span>
              <span>•</span>
              <span>전원 20대 전문 관리사</span>
              <span>•</span>
              <span>선입금 0원 100% 대면결제</span>
            </div>
          </div>

          <div style={{ borderRadius: '18px', border: '1px solid rgba(238,193,75,0.35)', background: 'linear-gradient(145deg, #121a2d 0%, #0b101c 100%)', padding: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#eec14b', letterSpacing: '0.04em', marginBottom: '6px' }}>
                서울·경기·인천 전용 · {info.gu} 전담
              </div>
              <div style={{ fontSize: '22px', fontWeight: 900, color: '#fde047', marginBottom: '4px', lineHeight: 1.25 }}>
                아름다운밤 홈타이 · 아밤 홈타이
              </div>
              <h2 style={{ fontSize: '17px', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0', lineHeight: 1.35 }}>
                {info.gu} 전 지역 1:1 프라이빗 방문
              </h2>
              <p style={{ fontSize: '13.5px', lineHeight: 1.7, color: '#cbd5e1', margin: 0 }}>
                <strong style={{ color: '#ffffff' }}>아밤 홈타이</strong>는 {info.areas.slice(0, 4).join(', ')} 등 {info.gu} 전 지역 {info.stay} 어디든 20대 전문 관리사가 직접 방문하는 100% 대면결제 출장안마·홈타이 서비스입니다.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href={PHONE_TEL} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px 16px', borderRadius: '12px', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', color: '#080c16', fontWeight: 900, fontSize: '15px', textDecoration: 'none' }}>
                <span>전화 즉시 예약 · {PHONE_NUM}</span>
              </a>
              <a href={smsHref} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '13px 16px', borderRadius: '12px', background: '#162036', border: '1px solid rgba(238,193,75,0.45)', color: '#fde047', fontWeight: 800, fontSize: '14px', textDecoration: 'none' }}>
                <span>문자 간편 예약하기</span>
              </a>
            </div>
          </div>
        </section>

        {/* 구별 고유 지역 특성 및 이용 팁 */}
        <section style={{ marginBottom: '28px', background: '#0f1626', border: '1px solid rgba(238,193,75,0.28)', borderRadius: '16px', padding: '20px 22px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fde047', margin: '0 0 10px 0' }}>
            {route.profile === 'business'
              ? `${info.gu} 호텔 · 오피스텔 1층 픽업 및 비즈니스 케어 안내`
              : route.profile === 'residential'
                ? `${info.gu} 아파트 · 자택 방문 홈타이 위생 세팅 안내`
                : `${info.gu} 심야 · 새벽 1:1 방문 및 부티크 호텔 배차 안내`}
          </h2>
          <p style={{ fontSize: '13.5px', lineHeight: 1.7, color: '#cbd5e1', margin: '0 0 10px 0', wordBreak: 'keep-all' }}>
            <strong style={{ color: '#ffffff' }}>{info.gu} 핵심 수요:</strong> {info.note}. 주요 숙박·주거 환경은 <strong>{info.stay}</strong> 중심으로 구성되어 있습니다.
          </p>
          <p style={{ fontSize: '13px', lineHeight: 1.65, color: '#94a3b8', margin: 0, wordBreak: 'keep-all' }}>
            {route.profile === 'business'
              ? `${info.stations.slice(0, 3).join('·')} 일대 호텔 및 레지던스 투숙 시 보안 엘리베이터 안내에 맞춰 1층 로비에서 대면 확인 후 객실로 동행합니다.`
              : route.profile === 'residential'
                ? `${info.areas.slice(0, 4).join('·')} 아파트·자택 이용 시 1회용 위생 시트, 천연 아로마 오일, 타월을 모두 지참하여 고객님께서 따로 준비하실 물품이 전혀 없습니다.`
                : `퇴근 후 자정~새벽 05:00 심야 시간대에도 ${info.stations.slice(0, 3).join('·')} 거점 대기조가 ${info.eta} 내 신속 방문하며, 예약금 없는 100% 대면결제입니다.`}
          </p>
        </section>

        {local && (
          <section style={{ marginBottom: '32px', background: '#0f1626', border: '1px solid #1e293b', borderRadius: '16px', padding: '22px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff', margin: '0 0 12px 0' }}>
              {info.gu} 지역 환경 및 방문 케어 안내
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
              {introParagraphs.map((para, i) => (
                <p key={i} style={{ fontSize: '13.5px', lineHeight: 1.75, color: '#cbd5e1', margin: 0, wordBreak: 'keep-all' }}>
                  {para}
                </p>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
              <div style={{ background: '#141c2e', borderRadius: '12px', padding: '14px' }}>
                <div style={{ fontSize: '13px', fontWeight: 800, color: '#fde047', marginBottom: '8px' }}>주요 거점 · 랜드마크</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {local.landmarks.map((lm) => (
                    <span key={lm} style={{ fontSize: '12px', color: '#e2e8f0', background: '#0f1626', border: '1px solid #28354d', borderRadius: '999px', padding: '4px 10px' }}>
                      {lm}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ background: '#141c2e', borderRadius: '12px', padding: '14px' }}>
                <div style={{ fontSize: '13px', fontWeight: 800, color: '#34d399', marginBottom: '8px' }}>{info.gu} 빠른 배차 팁</div>
                <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.65 }}>
                  {local.tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '19px', fontWeight: 900, color: '#ffffff', margin: '0 0 14px 0' }}>
            {info.gu} 세부 동 · 역세권 배차 안내
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
            {info.areas.map((area, idx) => (
              <Link
                key={area}
                href={`/seo/${encodeURIComponent(`${area}출장마사지`)}`}
                style={{ textDecoration: 'none', background: '#0f1626', border: '1px solid #1e293b', borderRadius: '14px', padding: '15px', display: 'flex', flexDirection: 'column', gap: '6px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontSize: '15px', fontWeight: 800, color: '#ffffff' }}>{area} 출장마사지</span>
                  <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#eec14b', background: 'rgba(238,193,75,0.12)', padding: '3px 8px', borderRadius: '999px' }}>{info.eta}</span>
                </div>
                <div style={{ fontSize: '12.5px', color: '#94a3b8' }}>
                  {info.stations[idx % info.stations.length]} 인근 · 자택 및 호텔 1:1 방문
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '19px', fontWeight: 900, color: '#ffffff', margin: '0 0 14px 0' }}>
            {info.gu} 정찰제 코스 안내
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
            {COURSES.map((c) => (
              <div key={c.name} style={{ background: '#0f1626', border: c.featured ? '1px solid rgba(238,193,75,0.5)' : '1px solid #1e293b', borderRadius: '16px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: 900, color: '#eec14b', margin: '0 0 6px 0' }}>{c.name}</h3>
                  <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {c.prices.map((p) => (
                    <div key={p.time} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', borderRadius: '10px', background: '#141c2e', fontSize: '13px' }}>
                      <span style={{ color: '#e2e8f0', fontWeight: 700 }}>{p.time}</span>
                      <span style={{ color: p.best ? '#fde047' : '#ffffff', fontWeight: 900 }}>{p.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '19px', fontWeight: 900, color: '#ffffff', margin: '0 0 14px 0' }}>
            {info.short}출장마사지 자주 묻는 질문
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {faqs.map((f) => (
              <div key={f.q} style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '14px', padding: '16px 18px' }}>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#fde047', marginBottom: '6px' }}>Q. {f.q}</div>
                <div style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.65 }}>{f.a}</div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '64px', background: '#0f1626', border: '1px solid #1e293b', borderRadius: '14px', padding: '18px' }}>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>인접 서울 자치구 바로가기</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {neighborLinks.map((n) => (
              <Link key={n.slug} href={`/${n.slug}`} style={{ textDecoration: 'none', fontSize: '12.5px', fontWeight: 700, color: '#cbd5e1', background: '#141c2e', border: '1px solid #28354d', borderRadius: '999px', padding: '6px 12px' }}>
                {n.label}
              </Link>
            ))}
            <Link href={`/seo/${encodeURIComponent(`${info.short}홈타이`)}`} style={{ textDecoration: 'none', fontSize: '12.5px', fontWeight: 700, color: '#fde047', background: 'rgba(238,193,75,0.1)', border: '1px solid rgba(238,193,75,0.35)', borderRadius: '999px', padding: '6px 12px' }}>
              {info.short}홈타이 바로가기
            </Link>
          </div>
        </section>
      </main>

      <AbamBottomBookingBar />
    </div>
  );
}
