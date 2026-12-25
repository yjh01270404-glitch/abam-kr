import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import AbamBrandLogo from '../../components/AbamBrandLogo';
import AbamBottomBookingBar from '../../components/AbamBottomBookingBar';
import RegionLiveStatusBanner from '../../components/RegionLiveStatusBanner';

export const dynamic = 'force-static';
export const revalidate = 86400;

const SITE_URL = 'https://abam.kr';
const CANONICAL_URL = `${SITE_URL}/gangnam`;
const PHONE_NUM = '010-7590-2239';
const PHONE_TEL = 'tel:010-7590-2239';
const SMS_HREF = `sms:01075902239?body=${encodeURIComponent('안녕하세요, 강남권 홈케어 예약 문의드립니다.')}`;

export const metadata: Metadata = {
  title: { absolute: '강남출장마사지 | 강남권 20대 전문 출장안마 · 홈타이' },
  description:
    '강남출장마사지는 역삼동, 논현동, 삼성동, 청담동, 압구정, 선릉 등 강남권 전 지역 20~30분 빠른 방문이 가능한 20대 전문 대면결제 출장안마·홈타이 서비스입니다. 선입금 없는 100% 대면결제, 자택·호텔 1:1 프라이빗 케어.',
  keywords: [
    '강남출장마사지',
    '강남출장안마',
    '강남홈타이',
    '강남역출장마사지',
    '역삼동출장마사지',
    '논현동출장마사지',
    '삼성동출장마사지',
    '청담동출장마사지',
    '압구정출장마사지',
    '선릉출장마사지',
    '신사동출장마사지',
    '대치동출장마사지',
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
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    title: '강남출장마사지 | 강남권 20대 전문 출장안마 · 홈타이',
    description:
      '강남출장마사지는 역삼동, 논현동, 삼성동, 청담동 등 강남권 전 지역 20~30분 빠른 방문이 가능한 20대 전문 대면결제 출장안마·홈타이입니다.',
    type: 'website',
    url: CANONICAL_URL,
    siteName: '아름다운밤 홈타이',
    locale: 'ko_KR',
    images: [
      {
        url: `${SITE_URL}/images/abam_suite_lounge_1200x628.jpg`,
        width: 1200,
        height: 628,
        alt: '강남출장마사지 아름다운밤 홈타이 강남권 20대 전문 출장안마',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '강남출장마사지 | 강남권 20대 전문 출장안마 · 홈타이',
    description:
      '역삼동·논현동·삼성동·청담동·압구정·선릉 강남권 전 지역 20~30분 방문, 선입금 0원 100% 대면결제.',
    images: [`${SITE_URL}/images/abam_suite_lounge_1200x628.jpg`],
  },
  other: {
    'geo.region': 'KR-11',
    'geo.placename': '서울특별시 강남구',
    'geo.position': '37.5172;127.0473',
    ICBM: '37.5172, 127.0473',
  },
};

const GANGNAM_ZONES = [
  { name: '역삼동 · 강남역 · 테헤란로', eta: '15~25분', note: '비즈니스호텔 · 오피스텔 · 레지던스 최우선 배차', link: '/seo/역삼동출장마사지' },
  { name: '논현동 · 신논현 · 학동', eta: '15~25분', note: '부티크호텔 · 원룸 · 고급 빌라 심야 신속 방문', link: '/seo/논현동출장마사지' },
  { name: '삼성동 · 코엑스 · 선릉역', eta: '20~25분', note: '코엑스 일대 호텔 투숙객 · 직장인 1:1 케어', link: '/seo/삼성동출장마사지' },
  { name: '청담동 · 압구정 · 신사동', eta: '20~30분', note: '청담·압구정·가로수길 프라이빗 자택 및 호텔', link: '/seo/청담동출장마사지' },
  { name: '대치동 · 도곡동 · 양재', eta: '20~30분', note: '대치·도곡 주거단지 · 타워팰리스 인근 방문', link: '/seo/대치동출장마사지' },
  { name: '서초 · 반포 · 잠실 인접권', eta: '20~30분', note: '강남권 인접 서초·반포·잠실 전 지역 동시 배차', link: '/seo/서초출장마사지' },
];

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
    desc: '전반 건식 지압으로 속근육을 풀고 후반 따뜻한 아로마 스웨디시로 마무리하는 강남 인기 코스입니다.',
    prices: [
      { time: '90분', price: '120,000원', best: true },
      { time: '120분', price: '160,000원' },
    ],
  },
];

const FAQS = [
  {
    q: '강남권 전 지역 방문까지 얼마나 걸리나요?',
    a: '역삼동, 논현동, 삼성동, 청담동, 압구정, 선릉 등 강남권 거점 상주 배차로 예약 확정 후 평균 20~30분 내 신속히 방문합니다.',
  },
  {
    q: '선입금이나 예약금을 요구하나요?',
    a: '아닙니다. 아름다운밤 홈타이는 선입금·예약금·출발비 0원의 100% 대면결제만 운영합니다. 관리사 도착 후 현장에서 결제하시면 됩니다.',
  },
  {
    q: '강남 일대 호텔·레지던스·오피스텔도 가능한가요?',
    a: '네, 테헤란로·강남역·삼성역·논현동 일대 모든 호텔, 모텔, 레지던스, 오피스텔, 자택에서 1:1 프라이빗하게 이용하실 수 있습니다.',
  },
  {
    q: '영업시간과 결제 수단은 어떻게 되나요?',
    a: '매일 저녁 19:00부터 익일 새벽 05:00까지 연중무휴 운영하며, 현금·계좌이체·카드 결제가 모두 가능합니다.',
  },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${CANONICAL_URL}#webpage`,
    name: '강남출장마사지 | 강남권 20대 전문 출장안마 · 홈타이',
    description:
      '강남출장마사지는 역삼동, 논현동, 삼성동, 청담동 등 강남권 전 지역 20~30분 빠른 방문이 가능한 20대 전문 대면결제 출장안마·홈타이 서비스입니다.',
    url: CANONICAL_URL,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '아름다운밤 홈타이', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: '강남출장마사지', item: CANONICAL_URL },
      ],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': ['HealthAndBeautyBusiness', 'LocalBusiness'],
    '@id': `${CANONICAL_URL}#business`,
    name: '아름다운밤 홈타이 — 강남권 전문',
    alternateName: ['강남출장마사지', '강남출장안마', '강남홈타이', '아밤 홈타이'],
    description:
      '역삼동·논현동·삼성동·청담동·압구정·선릉 등 강남권 전 지역 20~30분 방문, 20대 전문 관리사 1:1 프라이빗 대면결제 홈케어.',
    url: CANONICAL_URL,
    image: `${SITE_URL}/images/abam_suite_lounge_1200x628.jpg`,
    telephone: PHONE_NUM,
    geo: { '@type': 'GeoCoordinates', latitude: 37.5172, longitude: 127.0473 },
    areaServed: [
      { '@type': 'AdministrativeArea', name: '서울특별시 강남구' },
      { '@type': 'AdministrativeArea', name: '역삼동' },
      { '@type': 'AdministrativeArea', name: '논현동' },
      { '@type': 'AdministrativeArea', name: '삼성동' },
      { '@type': 'AdministrativeArea', name: '청담동' },
      { '@type': 'AdministrativeArea', name: '압구정동' },
      { '@type': 'AdministrativeArea', name: '신사동' },
      { '@type': 'AdministrativeArea', name: '대치동' },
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
    '@id': `${CANONICAL_URL}#faq`,
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

export default function GangnamPage() {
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
            <Link href="/keywords" style={{ fontSize: '12.5px', color: '#cbd5e1', fontWeight: 700, textDecoration: 'none', padding: '6px 10px', borderRadius: '8px', backgroundColor: '#141c2e', border: '1px solid #28354d' }}>
              전체지역
            </Link>
            <Link href="/" style={{ fontSize: '12.5px', color: '#080c16', fontWeight: 900, textDecoration: 'none', padding: '6px 12px', borderRadius: '8px', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)' }}>
              메인홈
            </Link>
          </div>
        </div>
      </header>

      <RegionLiveStatusBanner hubName="강남권 전문 (역삼·논현·삼성·청담)" />

      <main className="abam-sub-container">
        <nav aria-label="breadcrumb" style={{ marginBottom: '16px' }}>
          <ol style={{ display: 'flex', gap: '6px', listStyle: 'none', margin: 0, padding: 0, fontSize: '12.5px', color: '#94a3b8', flexWrap: 'wrap' }}>
            <li><Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>아름다운밤 홈타이</Link></li>
            <li>›</li>
            <li style={{ color: '#eec14b', fontWeight: 800 }}>강남출장마사지 (강남권 전문)</li>
          </ol>
        </nav>

        <section className="abam-sub-hero-2col" style={{ marginBottom: '32px' }}>
          <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid #1e293b', background: '#0f1626', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 16px 40px rgba(0,0,0,0.45)' }}>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', minHeight: '220px', background: '#0b1120' }}>
              <Image
                src="/images/abam_suite_lounge_1200x628.jpg"
                alt="강남출장마사지 아름다운밤 홈타이 강남권 20대 전문 출장안마"
                fill
                sizes="(max-width: 1023px) 100vw, 640px"
                style={{ objectFit: 'cover', objectPosition: 'center 25%' }}
                priority
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,12,22,0.95) 0%, rgba(8,12,22,0.35) 60%, transparent 100%)' }} />
              <div style={{ position: 'absolute', top: '14px', left: '16px', display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(8,12,22,0.86)', border: '1px solid rgba(238,193,75,0.45)', borderRadius: '999px', padding: '5px 12px', fontSize: '11.5px', fontWeight: 800, color: '#eec14b' }}>
                <span>강남권 전담 배차 · 100% 대면결제</span>
              </div>
              <div style={{ position: 'absolute', bottom: '16px', left: '18px', right: '18px', color: '#ffffff' }}>
                <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#fde047', marginBottom: '4px' }}>
                  역삼동 · 논현동 · 삼성동 · 청담동 · 압구정 · 선릉 20~30분 방문
                </div>
                <h1 style={{ fontSize: 'clamp(20px, 2.3vw, 28px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.3, margin: 0, color: '#ffffff', wordBreak: 'keep-all' }}>
                  강남출장마사지 | 강남권 20대 전문 출장안마 · 홈타이
                </h1>
              </div>
            </div>

            <div style={{ padding: '16px 18px', background: '#0f1626', borderTop: '1px solid #1e293b', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between', fontSize: '12.5px', color: '#cbd5e1' }}>
              <span>평균 20~30분 신속 도착</span>
              <span>•</span>
              <span>전원 20대 전문 관리사</span>
              <span>•</span>
              <span>선입금 0원 100% 대면결제</span>
            </div>
          </div>

          <div style={{ borderRadius: '18px', border: '1px solid rgba(238,193,75,0.35)', background: 'linear-gradient(145deg, #121a2d 0%, #0b101c 100%)', padding: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#eec14b', letterSpacing: '0.04em', marginBottom: '6px' }}>
                서울·경기·인천 전용 · 강남권 전담
              </div>
              <div style={{ fontSize: '22px', fontWeight: 900, color: '#fde047', marginBottom: '4px', lineHeight: 1.25 }}>
                아름다운밤 홈타이 · 아밤 홈타이
              </div>
              <h2 style={{ fontSize: '17px', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0', lineHeight: 1.35 }}>
                강남권 전 지역 1:1 프라이빗 방문
              </h2>
              <p style={{ fontSize: '13.5px', lineHeight: 1.7, color: '#cbd5e1', margin: 0 }}>
                <strong style={{ color: '#ffffff' }}>아름다운밤 홈타이</strong>는 역삼동, 논현동, 삼성동, 청담동 등 강남 전 지역 호텔·오피스텔·자택으로 20대 전문 관리사가 직접 방문하는 프리미엄 100% 대면결제 출장안마·홈타이 서비스입니다.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href={PHONE_TEL} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px 16px', borderRadius: '12px', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', color: '#080c16', fontWeight: 900, fontSize: '15px', textDecoration: 'none' }}>
                <span>전화 즉시 예약 · {PHONE_NUM}</span>
              </a>
              <a href={SMS_HREF} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '13px 16px', borderRadius: '12px', background: '#162036', border: '1px solid rgba(238,193,75,0.45)', color: '#fde047', fontWeight: 800, fontSize: '14px', textDecoration: 'none' }}>
                <span>문자 간편 예약하기</span>
              </a>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '19px', fontWeight: 900, color: '#ffffff', margin: '0 0 14px 0' }}>
            강남권 세부 배차 권역
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
            {GANGNAM_ZONES.map((z) => (
              <Link key={z.name} href={z.link} style={{ textDecoration: 'none', background: '#0f1626', border: '1px solid #1e293b', borderRadius: '14px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontSize: '15px', fontWeight: 800, color: '#ffffff' }}>{z.name}</span>
                  <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#eec14b', background: 'rgba(238,193,75,0.12)', padding: '3px 8px', borderRadius: '999px' }}>{z.eta}</span>
                </div>
                <div style={{ fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.5 }}>{z.note}</div>
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '19px', fontWeight: 900, color: '#ffffff', margin: '0 0 14px 0' }}>
            강남권 정찰제 코스 안내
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

        <section style={{ marginBottom: '64px' }}>
          <h2 style={{ fontSize: '19px', fontWeight: 900, color: '#ffffff', margin: '0 0 14px 0' }}>
            강남출장마사지 자주 묻는 질문
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {FAQS.map((f) => (
              <div key={f.q} style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '14px', padding: '16px 18px' }}>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#fde047', marginBottom: '6px' }}>Q. {f.q}</div>
                <div style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.65 }}>{f.a}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <AbamBottomBookingBar />
    </div>
  );
}
