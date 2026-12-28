import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: '#080c16',
  colorScheme: 'dark',
};

const GOOGLE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const NAVER_VERIFICATION = process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION;
const BING_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL('https://abam.kr'),
  title: {
    default: '서울·경기·인천 출장마사지 · 출장안마 · 홈타이 | 100% 대면결제 — 아밤 홈타이',
    template: '%s | 아밤 홈타이',
  },
  description:
    '아밤 홈타이(아름다운밤 홈타이)는 강남·서초·송파·마포 등 서울 25개구와 경기·인천 전 지역 20~30분 빠른 방문이 가능한 20대 전문 선입금 없는 100% 대면결제(후불제) 출장마사지·출장안마·홈타이입니다.',
  keywords: [
    '출장마사지',
    '출장홈타이',
    '홈타이',
    '홈마사지',
    '서울홈마사지',
    '서울출장마사지',
    '경기출장마사지',
    '인천출장마사지',
    '송도출장마사지',
    '서울출장홈타이',
    '경기출장홈타이',
    '호텔출장마사지',
    '출장안마',
    '서울출장안마',
    '영등포출장안마',
    '경기출장안마',
    '수원출장마사지',
    '분당출장마사지',
    '판교출장마사지',
    '일산출장마사지',
    '부천출장마사지',
    '평택출장마사지',
    '동탄출장마사지',
    '용인출장마사지',
    '안양출장마사지',
    '김포출장마사지',
    '파주출장마사지',
    '하남출장마사지',
    '강남출장마사지',
    '서초출장마사지',
    '송파출장마사지',
    '마포출장마사지',
    '영등포출장마사지',
    '용산출장마사지',
    '20대출장마사지',
    '대면결제출장마사지',
    '아밤출장마사지',
    '아밤홈타이',
    '아밤',
    'Abam.kr',
  ].join(', '),
  applicationName: '아름다운밤 홈타이',
  authors: [{ name: '아름다운밤 홈타이', url: 'https://abam.kr' }],
  creator: '아름다운밤 홈타이',
  publisher: '아름다운밤 홈타이',
  category: '뷰티 & 웰니스',
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://abam.kr/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/favicon.png', type: 'image/png', sizes: '96x96' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: '서울·경기·인천 출장마사지 · 출장안마 · 홈타이 | 100% 대면결제 — 아밤 홈타이',
    description:
      '아밤 홈타이(아름다운밤 홈타이)는 서울 25개구 및 경기·인천 전 지역 20~30분 빠른 방문이 가능한 20대 전문 선입금 없는 100% 대면결제 출장마사지·출장안마·홈타이입니다.',
    type: 'website',
    locale: 'ko_KR',
    url: 'https://abam.kr/',
    siteName: '아름다운밤 홈타이',
    images: [
      {
        url: 'https://abam.kr/images/abam-lounge-portrait-v2-wide.jpg',
        width: 1200,
        height: 628,
        alt: '출장마사지 · 출장 홈타이 아밤 Abam.kr',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '서울·경기·인천 출장마사지 · 홈타이·홈마사지 1위 아밤 | 선입금 0원 100% 대면결제',
    description: '평점 4.9 (리뷰 376개) | 전원 20대 관리사 서울·경기·인천 전 지역 30분 도착. 선입금 없는 100% 대면결제. 타이 7만~/아로마 9만~ 정찰제.',
    images: ['https://abam.kr/images/abam-lounge-portrait-v2-wide.jpg'],
  },
  verification: {
    google: GOOGLE_VERIFICATION || 'ZSsZ3IOFH6m1M9j4rDusM0JtIUEthMBc7cGvIvawXhk',
    other: {
      ...(NAVER_VERIFICATION ? { 'naver-site-verification': NAVER_VERIFICATION } : { 'naver-site-verification': '1053bf5d552dd5d9f8c3688de5d9d694654271ca' }),
      ...(BING_VERIFICATION ? { 'msvalidate.01': BING_VERIFICATION } : {}),
    },
  },
  other: {
    'format-detection': 'telephone=yes',
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'geo.region': 'KR-11;KR-41',
    'geo.placename': '서울특별시·경기도',
    'geo.position': '37.5665;126.9780',
    'ICBM': '37.5665, 126.9780',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="stylesheet" as="style" crossOrigin="anonymous" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                '@id': 'https://abam.kr/#website',
                name: '아름다운밤 홈타이',
                alternateName: ['아밤 홈타이', '아밤', 'Abam.kr'],
                url: 'https://abam.kr/',
                publisher: { '@id': 'https://abam.kr/#organization' },
              },
              {
                '@context': 'https://schema.org',
                '@type': 'Organization',
                '@id': 'https://abam.kr/#organization',
                name: '아름다운밤 홈타이',
                alternateName: ['아밤 홈타이', '아밤', 'Abam.kr'],
                url: 'https://abam.kr/',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://abam.kr/icon-192.png',
                  width: 192,
                  height: 192,
                },
              },
            ]),
          }}
        />

        {/* Google Ads Tag (gtag.js) & Automatic Conversion Tracking */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17531598852" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-17531598852');
              if (typeof document !== 'undefined') {
                document.addEventListener('click', function(e) {
                  if (e.defaultPrevented) return;
                  var target = e.target && e.target.closest ? e.target.closest('a') : null;
                  if (!target) return;
                  if (target.getAttribute('data-no-conv') === '1' || (target.closest && target.closest('[data-no-conv="1"]'))) return;
                  var href = target.getAttribute('href') || '';
                  var sendTarget = window.__ABAM_AW_SEND_TO || 'AW-17531598852/I8qyCL-Vg7odEITw26dB';
                  var now = Date.now();
                  var lastStored = 0;
                  try { lastStored = Number(sessionStorage.getItem('abam_last_conv_at') || '0') || 0; } catch (err) {}
                  var lastAt = Math.max(typeof window.__abamLastConvAt === 'number' ? window.__abamLastConvAt : 0, lastStored);
                  if (lastAt > 0 && (now - lastAt) < 30000) return;

                  var method = '';
                  var label = '';
                  if (href.startsWith('tel:')) {
                    var digits = href.replace(/[^0-9]/g, '');
                    if (digits.indexOf('75902239') === -1) return;
                    method = 'phone';
                    label = 'phone_call';
                  } else if (href.startsWith('sms:')) {
                    var bodyMatch = /[?&]body=([^&#]+)/.exec(href);
                    var decodedBody = '';
                    try { decodedBody = bodyMatch ? decodeURIComponent(bodyMatch[1]).trim() : ''; } catch (err) {}
                    if (decodedBody.length < 8) return;
                    method = 'sms';
                    label = 'sms_booking';
                  } else if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
                    var textMatch = /[?&]text=([^&#]+)/.exec(href);
                    var decodedText = '';
                    try { decodedText = textMatch ? decodeURIComponent(textMatch[1]).trim() : ''; } catch (err) {}
                    if (decodedText.length < 8) return;
                    method = 'whatsapp';
                    label = 'whatsapp_booking';
                  } else {
                    return;
                  }

                  window.__abamLastConvAt = now;
                  try { sessionStorage.setItem('abam_last_conv_at', String(now)); } catch (err) {}
                  gtag('event', 'conversion', { 'send_to': sendTarget, 'transaction_id': 'abam_dom_' + now, 'event_category': 'lead', 'event_label': label, 'value': 110000, 'currency': 'KRW' });
                  if (method === 'sms') {
                    gtag('event', 'conversion', { 'send_to': 'AW-17531598852/sDwJCJbYltIdEITw26dB', 'transaction_id': 'abam_dom_sms_' + now });
                  } else if (method === 'phone') {
                    gtag('event', 'conversion', { 'send_to': 'AW-17531598852/RcGcCP63l9IdEITw26dB', 'transaction_id': 'abam_dom_tel_' + now });
                  }
                  gtag('event', 'generate_lead', { 'method': method, 'value': 110000, 'currency': 'KRW' });
                });
              }
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
