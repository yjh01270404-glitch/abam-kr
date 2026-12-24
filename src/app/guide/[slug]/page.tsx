import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AbamBrandLogo from '../../../components/AbamBrandLogo';
import AbamBottomBookingBar from '../../../components/AbamBottomBookingBar';
import RegionLiveStatusBanner from '../../../components/RegionLiveStatusBanner';
import { GUIDES, getGuide } from '../../../lib/guides';
import { DISTRICTS, hubKeywordFor } from '../../../lib/region-data';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  const url = `https://abam.kr/guide/${g.slug}`;
  return {
    title: { absolute: `${g.title} | Abam.kr` },
    description: g.description,
    keywords: g.keywords.join(', '),
    alternates: { canonical: url },
    openGraph: { title: g.title, description: g.description, url, type: 'article', locale: 'ko_KR', siteName: 'Abam.kr', images: ['https://abam.kr/images/abam-lounge-portrait-v2-wide.jpg'] },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const url = `https://abam.kr/guide/${g.slug}`;
  const others = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 4);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.title,
      description: g.description,
      datePublished: g.published,
      dateModified: g.published,
      inLanguage: 'ko-KR',
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'Abam.kr', url: 'https://abam.kr' },
      publisher: { '@type': 'Organization', name: 'Abam.kr', logo: { '@type': 'ImageObject', url: 'https://abam.kr/icon.png' } },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Abam.kr 홈', item: 'https://abam.kr' },
        { '@type': 'ListItem', position: 2, name: '이용 가이드', item: 'https://abam.kr/guide' },
        { '@type': 'ListItem', position: 3, name: g.title, item: url },
      ],
    },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#080c16', color: '#f8fafc', fontFamily: '-apple-system, BlinkMacSystemFont, "Pretendard", sans-serif' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header style={{ background: 'rgba(8,12,22,0.96)', backdropFilter: 'blur(16px)', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="abam-sub-header-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <AbamBrandLogo size="header" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Link href="/guide" style={{ color: '#cbd5e1', fontSize: '13px', textDecoration: 'none', padding: '6px 11px', borderRadius: '8px', background: '#141c2e', border: '1px solid #28354d' }}>가이드 목록</Link>
            <Link href="/" style={{ color: '#080c16', fontSize: '13px', fontWeight: 900, textDecoration: 'none', padding: '6px 12px', borderRadius: '8px', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)' }}>메인홈</Link>
          </div>
        </div>
      </header>

      <RegionLiveStatusBanner hubName="아밤 공식 이용 가이드" />

      <main className="abam-sub-container">
        <nav aria-label="breadcrumb" style={{ marginBottom: '18px', fontSize: '12.5px', color: '#94a3b8' }}>
          <Link href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>홈</Link> ›{' '}
          <Link href="/guide" style={{ color: '#94a3b8', textDecoration: 'none' }}>이용 가이드</Link> ›{' '}
          <span style={{ color: '#eec14b', fontWeight: 800 }}>{g.h1}</span>
        </nav>

        {/* PC 에디토리얼 2컬럼(본문 + 스티키 예약 사이드바) / 모바일 1컬럼 */}
        <div className="abam-sub-editorial-grid">
          <div>
            <article style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '18px', padding: '28px 24px', marginBottom: '24px' }}>
              <div style={{ display: 'inline-block', padding: '4px 11px', borderRadius: '999px', background: 'rgba(238,193,75,0.14)', border: '1px solid rgba(238,193,75,0.38)', color: '#fde047', fontSize: '11.5px', fontWeight: 800, marginBottom: '12px' }}>
                업데이트: {g.published} · 100% 대면결제 공식 안내
              </div>
              <h1 style={{ fontSize: 'clamp(22px, 2.4vw, 29px)', fontWeight: 900, margin: '0 0 12px', lineHeight: 1.35, color: '#ffffff', wordBreak: 'keep-all' }}>
                {g.h1}
              </h1>
              <p style={{ fontSize: '14.5px', lineHeight: 1.75, color: '#cbd5e1', margin: '0 0 20px', paddingBottom: '18px', borderBottom: '1px solid #1e293b', wordBreak: 'keep-all' }}>
                {g.description}
              </p>

              {g.sections.map((s) => (
                <section key={s.heading} style={{ marginTop: '24px' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: 900, margin: '0 0 10px', color: '#fde047', borderLeft: '4px solid #eec14b', paddingLeft: '12px' }}>
                    {s.heading}
                  </h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} style={{ fontSize: '14.5px', lineHeight: 1.8, color: '#e2e8f0', margin: '0 0 12px', wordBreak: 'keep-all' }}>{p}</p>
                  ))}
                  {s.bullets && (
                    <ul style={{ margin: '8px 0 0', padding: '14px 18px 14px 32px', background: '#141d31', borderRadius: '12px', border: '1px solid #24324d', fontSize: '14px', lineHeight: 1.8, color: '#cbd5e1' }}>
                      {s.bullets.map((b) => <li key={b} style={{ marginBottom: '4px' }}>{b}</li>)}
                    </ul>
                  )}
                </section>
              ))}
            </article>

            <section style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '16px', padding: '22px 20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: 900, margin: '0 0 12px', color: '#ffffff' }}>서울 주요 구별 출장마사지 안내 바로가기</h2>
              <div className="abam-sub-pills-grid">
                {DISTRICTS.map((d) => (
                  <Link
                    key={d.gu}
                    href={`/seo/${encodeURIComponent(hubKeywordFor(d))}`}
                    style={{
                      color: '#e2e8f0',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      padding: '8px 6px',
                      background: '#141d31',
                      border: '1px solid #24324d',
                      borderRadius: '8px',
                      textAlign: 'center',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {d.short}출장마사지
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* 우측 스티키 예약 & 연관 가이드 사이드바 */}
          <aside className="abam-sub-sticky-side" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ background: 'linear-gradient(180deg, #10192e 0%, #0b1120 100%)', border: '1.5px solid rgba(238,193,75,0.42)', borderRadius: '16px', padding: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#34d399', marginBottom: '6px' }}>🛡️ 선입금 0원 · 100% 대면결제</div>
              <h3 style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff', margin: '0 0 8px' }}>서울·경기·인천 실시간 예약</h3>
              <p style={{ fontSize: '13px', lineHeight: 1.65, color: '#cbd5e1', margin: '0 0 14px', wordBreak: 'keep-all' }}>
                매일 19:00 ~ 익일 05:00 운영. 자택·오피스텔·호텔 25~35분 내 신속 방문합니다.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button
                  type="button"
                  data-abam-open-modal="true"
                  style={{ height: '46px', width: '100%', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', color: '#080c16', fontWeight: 900, fontSize: '14px', cursor: 'pointer' }}
                >
                  💬 문자 간편예약 양식 열기
                </button>
                <a
                  href="tel:010-7590-2239"
                  style={{ height: '44px', width: '100%', borderRadius: '10px', border: '1px solid #34d399', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: '#ffffff', fontWeight: 900, fontSize: '14px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  📞 전화 예약 010-7590-2239
                </a>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                  <a
                    href="/vcard"
                    style={{ height: '36px', borderRadius: '8px', border: '1px solid #334155', background: '#131d31', color: '#e2e8f0', fontWeight: 800, fontSize: '11.5px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    📱 연락처 1초 저장
                  </a>
                </div>
              </div>
            </div>

            <div style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '16px', padding: '18px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 900, color: '#ffffff', margin: '0 0 10px' }}>함께 보면 좋은 가이드</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/guide/${o.slug}`}
                    style={{
                      color: '#cbd5e1',
                      fontSize: '13px',
                      fontWeight: 700,
                      lineHeight: 1.45,
                      textDecoration: 'none',
                      padding: '10px 12px',
                      background: '#141d31',
                      border: '1px solid #24324d',
                      borderRadius: '10px',
                    }}
                  >
                    {o.title}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <AbamBottomBookingBar smsMessage={`[아밤 가이드 문의 - ${g.title}] 코스 및 예약 문의드립니다.`} />
    </div>
  );
}
