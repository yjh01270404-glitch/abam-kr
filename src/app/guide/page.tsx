import type { Metadata } from 'next';
import Link from 'next/link';
import { GUIDES } from '../../lib/guides';
import AbamBrandLogo from '../../components/AbamBrandLogo';
import AbamBottomBookingBar from '../../components/AbamBottomBookingBar';
import RegionLiveStatusBanner from '../../components/RegionLiveStatusBanner';

export const metadata: Metadata = {
  title: { absolute: '출장마사지 이용 가이드 — 가격·예약·호텔 총정리 | Abam.kr' },
  description: '출장마사지 가격, 이용 방법, 호텔 이용 팁, 코스 선택까지. Abam.kr 프라이빗 1:1 방문 홈케어(서울·경기·인천 전역 자택·호텔)의 이용 가이드 모음.',
  alternates: { canonical: 'https://abam.kr/guide' },
};

const PHONE_TEL = 'tel:010-6607-2239';

export default function GuideIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: '출장마사지 이용 가이드',
    url: 'https://abam.kr/guide',
    hasPart: GUIDES.map((g) => ({ '@type': 'Article', headline: g.title, url: `https://abam.kr/guide/${g.slug}` })),
  };

  return (
    <div style={{ minHeight: '100vh', background: '#080c16', color: '#f8fafc', fontFamily: '-apple-system, BlinkMacSystemFont, "Pretendard", sans-serif' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header style={{ background: 'rgba(8,12,22,0.96)', backdropFilter: 'blur(16px)', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="abam-sub-header-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <AbamBrandLogo size="header" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Link href="/keywords" style={{ color: '#cbd5e1', fontSize: '13px', textDecoration: 'none', padding: '6px 11px', borderRadius: '8px', background: '#141c2e', border: '1px solid #28354d' }}>전체지역</Link>
            <Link href="/" style={{ color: '#080c16', fontSize: '13px', fontWeight: 900, textDecoration: 'none', padding: '6px 12px', borderRadius: '8px', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)' }}>메인홈</Link>
          </div>
        </div>
      </header>

      <RegionLiveStatusBanner hubName="처음 이용 고객 공식 가이드" />

      <main className="abam-sub-container">
        <nav aria-label="breadcrumb" style={{ marginBottom: '16px', fontSize: '12.5px', color: '#94a3b8' }}>
          <Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>홈</Link> ›{' '}
          <span style={{ color: '#eec14b', fontWeight: 800 }}>이용 가이드</span>
        </nav>

        <section className="abam-sub-hero-2col" style={{ background: 'linear-gradient(180deg, #0f1626 0%, #0b101d 100%)', border: '1px solid #1e293b', borderRadius: '18px', padding: '26px 24px', marginBottom: '28px' }}>
          <div>
            <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '999px', background: 'rgba(238,193,75,0.14)', border: '1px solid rgba(238,193,75,0.38)', color: '#fde047', fontSize: '12px', fontWeight: 800, marginBottom: '12px' }}>
              OFFICIAL CONCIERGE GUIDE
            </span>
            <h1 style={{ fontSize: 'clamp(22px, 2.5vw, 30px)', fontWeight: 900, margin: '0 0 10px', lineHeight: 1.35, color: '#ffffff' }}>
              출장마사지 · 홈타이 안심 이용 가이드
            </h1>
            <p style={{ fontSize: '14.5px', lineHeight: 1.7, color: '#cbd5e1', margin: 0, wordBreak: 'keep-all' }}>
              서울·경기·인천 전역 자택·호텔 프라이빗 1:1 방문 홈케어를 처음 이용하시는 분들을 위해 정찰 가격 기준, 예약 5단계 절차, 호텔 1층 로비 픽업 매너, 선입금 사기 예방 수칙을 투명하게 정리했습니다.
            </p>
          </div>

          <div style={{ background: '#0b1120', border: '1.5px solid rgba(238,193,75,0.38)', borderRadius: '14px', padding: '18px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
            <div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '3px' }}>예약 및 상담 직통 (매일 19:00 ~ 05:00 운영)</div>
              <div style={{ fontSize: '24px', fontWeight: 900, color: '#eec14b' }}>010-6607-2239</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                data-abam-open-modal="true"
                style={{ height: '44px', borderRadius: '9px', border: 'none', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', color: '#080c16', fontWeight: 900, fontSize: '13.5px', cursor: 'pointer' }}
              >
                💬 문자 간편예약
              </button>
              <a
                href={PHONE_TEL}
                style={{ height: '44px', borderRadius: '9px', border: '1px solid #34d399', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: '#ffffff', fontWeight: 900, fontSize: '13.5px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                📞 전화 즉시예약
              </a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <a
                href="/vcard"
                style={{ height: '38px', borderRadius: '8px', border: '1px solid #334155', background: '#131d31', color: '#e2e8f0', fontWeight: 800, fontSize: '12px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                📱 연락처 1초 저장
              </a>
            </div>
          </div>
        </section>

        {/* PC 2열 균등 높이 카드 / 모바일 1열 */}
        <section>
          <div className="abam-sub-grid-2col">
            {GUIDES.map((g, idx) => (
              <Link
                key={g.slug}
                href={`/guide/${g.slug}`}
                style={{
                  textDecoration: 'none',
                  background: '#0f1626',
                  border: '1px solid #1e293b',
                  borderRadius: '16px',
                  padding: '22px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#eec14b', background: 'rgba(238,193,75,0.12)', padding: '3px 9px', borderRadius: '999px' }}>
                      GUIDE 0{idx + 1}
                    </span>
                    <span style={{ fontSize: '11.5px', color: '#64748b' }}>{g.published}</span>
                  </div>
                  <h2 style={{ fontSize: '17px', fontWeight: 900, color: '#ffffff', margin: '0 0 8px', lineHeight: 1.4, wordBreak: 'keep-all' }}>
                    {g.title}
                  </h2>
                  <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.65, margin: 0, wordBreak: 'keep-all' }}>
                    {g.description}
                  </p>
                </div>
                <div style={{ paddingTop: '10px', borderTop: '1px solid #1e293b', fontSize: '13px', fontWeight: 800, color: '#fde047', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>가이드 전문 읽기</span>
                  <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          <img src="/images/abam-lounge-portrait-v2-square.jpg" alt="아밤 1:1 VIP 컨시어지 안내" style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '14px', border: '1px solid #1e293b' }} />
          <img src="/images/abam-lounge-portrait-v2-wide.jpg" alt="아밤 서울·경기 홈케어 컨시어지" style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '14px', border: '1px solid #1e293b' }} />
        </section>
      </main>

      <AbamBottomBookingBar smsMessage="[아밤 가이드 문의] 코스 및 예약 문의드립니다." />
    </div>
  );
}
