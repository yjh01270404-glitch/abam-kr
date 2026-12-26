import Link from "next/link";
import Image from "next/image";
import { permanentRedirect } from "next/navigation";
import AbamBrandLogo from "../../../components/AbamBrandLogo";
import AbamBottomBookingBar from "../../../components/AbamBottomBookingBar";
import RegionLiveStatusBanner from "../../../components/RegionLiveStatusBanner";
import {
  INDEXABLE_KEYWORDS,
  generateSeoPageData,
  isIndexableKeyword,
  isServedKeyword,
  hubKeywordFor,
  generateUniqueSeoSections,
  canonicalPathFor,
  redirectPathFor,
} from "../../../lib/seo-keywords";
import { DISTRICTS } from "../../../lib/region-data";
import { findGeoLocation } from "../../../lib/geo-coords";

type Props = { params: Promise<{ keyword: string }> };

export const dynamic = "force-static";
export const revalidate = 86400;
export const dynamicParams = true;

const SITE_URL  = "https://abam.kr";
const SEO_HERO_POOL = [
  "/images/abam_suite_lounge_1200x628.jpg",
  "/images/abam_course_b_aroma.jpg",
  "/images/abam_course_a_thai.jpg",
  "/images/abam_course_c_vip.jpg",
  "/images/abam-concierge-wide.jpg",
  "/images/abam-lounge-portrait-v2-wide.jpg",
];
const HOMETHAI_HERO_POOL = [
  "/images/t_songi.jpg",
  "/images/t_sueun.jpg",
  "/images/t_suji.jpg",
  "/images/t_yerin.jpg",
  "/images/therapist_chaewon.jpg",
  "/images/therapist_minseo.jpg",
  "/images/therapist_yerin.jpg",
  "/images/ace_jia.jpg",
  "/images/ace_seoa.jpg",
  "/images/ace_yuna.jpg",
  "/images/abam_suite_lounge_1200x628.jpg",
  "/images/abam-lounge-portrait-v2-wide.jpg",
  "/images/abam-concierge-wide.jpg",
  "/images/model_chaeeun.jpg",
];

function pickSeoHeroImage(kw: string): string {
  const pool = /홈타이/.test(kw) ? HOMETHAI_HERO_POOL : SEO_HERO_POOL;
  let hash = 0;
  for (let i = 0; i < kw.length; i++) {
    hash = ((hash << 5) - hash + kw.charCodeAt(i)) | 0;
  }
  return pool[Math.abs(hash) % pool.length];
}
const UNIFIED_SMS_BODY = encodeURIComponent("안녕하세요, 홈케어 예약 문의드립니다. 지금 바로 방문 가능한가요? 도착 예상시간 부탁드립니다.");
const SMS_HREF  = `sms:01075902239?body=${UNIFIED_SMS_BODY}`;
const PHONE_TEL = "tel:01075902239";
const PHONE_NUM = "010-7590-2239";

const COMPARISON_ROWS = [
  {
    category: "정찰 요금",
    thai: "70,000원 ~ 120,000원",
    aroma: "80,000원 ~ 140,000원",
    vip: "130,000원 ~ 160,000원",
  },
  {
    category: "소요 시간",
    thai: "60분 / 90분 / 120분",
    aroma: "60분 / 90분 / 120분",
    vip: "90분 / 120분 (VIP 풀케어)",
  },
  {
    category: "관리 방식",
    thai: "전통 건식 지압 · 스트레칭",
    aroma: "천연 에센셜 오일 스웨디시",
    vip: "전반 건식 지압 + 후반 아로마",
  },
  {
    category: "추천 대상",
    thai: "뭉친 어깨·허리 집중 이완",
    aroma: "림프 순환 및 깊은 숙면 휴식",
    vip: "지압과 오일 힐링 동시 케어",
  },
];

const COURSES = [
  {
    id: "thai",
    code: "A코스",
    name: "타이",
    fullTitle: "A코스 건식타이",
    badge: "건식 전통 지압",
    img: "/images/thai.jpg",
    priceSummary: "70,000원 ~ 120,000원",
    desc: "오일 없는 건식 깊은 압의 전신 지압과 스트레칭으로 뭉친 속근육을 시원하게 풀어주고 전신 균형을 잡아줍니다.",
    defaultCourse: "타이 60분 (7만)",
    prices: [
      { time: "60분", price: "70,000원", modalVal: "타이 60분 (7만)" },
      { time: "90분", price: "90,000원", modalVal: "타이 90분 (9만)", isBest: true },
      { time: "120분", price: "120,000원", modalVal: "타이 120분 (12만)" },
    ],
  },
  {
    id: "aroma",
    code: "B코스",
    name: "아로마",
    fullTitle: "B코스 힐링아로마",
    badge: "★ BEST 대표 추천",
    img: "/images/aroma.jpg",
    priceSummary: "80,000원 ~ 140,000원",
    desc: "최고급 식물성 천연 에센셜 오일을 사용하여 부드럽게 전신을 관리하고 림프 순환과 깊은 숙면 휴식을 돕습니다.",
    defaultCourse: "아로마 90분 (11만)",
    isFeatured: true,
    prices: [
      { time: "60분", price: "80,000원", modalVal: "아로마 60분 (8만)" },
      { time: "90분", price: "110,000원", modalVal: "아로마 90분 (11만)", isBest: true },
      { time: "120분", price: "140,000원", modalVal: "아로마 120분 (14만)" },
    ],
  },
  {
    id: "special",
    code: "C코스",
    name: "스페셜",
    fullTitle: "C코스 건식타이+힐링아로마",
    badge: "👑 VIP 올인원",
    img: "/images/flower_spa.jpg",
    priceSummary: "130,000원 ~ 160,000원",
    desc: "전반부 건식 지압으로 뭉친 근육을 풀고 후반부 따뜻한 아로마 스웨디시로 림프를 순환시키는 VIP 복합 코스입니다.",
    defaultCourse: "스페셜 90분 (13만)",
    prices: [
      { time: "90분", price: "130,000원", modalVal: "스페셜 90분 (13만)", isBest: true },
      { time: "120분", price: "160,000원", modalVal: "스페셜 120분 (16만)" },
    ],
  },
];

export async function generateStaticParams() {
  return INDEXABLE_KEYWORDS.map((keyword) => ({
    keyword: keyword.replace(/\s+/g, "-"),
  }));
}

export async function generateMetadata({ params }: Props) {
  const { keyword } = await params;
  let decoded = keyword;
  try {
    decoded = decodeURIComponent(keyword).replace(/-/g, " ");
  } catch {
    return {};
  }
  if (!isServedKeyword(decoded)) {
    return { robots: { index: false, follow: true }, alternates: { canonical: SITE_URL } };
  }
  const data = generateSeoPageData(keyword);
  const selfUrl = `${SITE_URL}/seo/${encodeURIComponent(decoded.replace(/\s+/g, "-"))}`;
  // 같은 의도의 변형 페이지(안마·홈타이 등)·하위 상권 페이지는 대표 URL 로 canonical 통합한다.
  const canonPath = canonicalPathFor(decoded);
  const canonicalUrl = canonPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${canonPath}`;
  const consolidated = canonicalUrl !== selfUrl;
  const canIndex = isIndexableKeyword(decoded) || (consolidated && canonPath !== "/");

  return {
    title: { absolute: data.title },
    description: data.description,
    keywords: [
      ...data.keywords,
      `${decoded} 가격`, `${decoded} 코스`, `${decoded} 비용`,
      `${decoded} 안마`, `${decoded} 마사지`,
      "프라이빗 1:1 방문 홈케어", "Abam.kr",
      "출장마사지가격", "출장안마가격",
    ].join(", "),
    robots: {
      index: canIndex,
      follow: true,
      googleBot: {
        index: canIndex,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large" as const,
        "max-video-preview": -1,
      },
    },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${decoded} — 아밤(Abam.kr) 1:1 방문 홈케어`,
      description: data.description,
      type: "website" as const,
      url: canonicalUrl,
      siteName: "아름다운밤 홈타이",
      locale: "ko_KR",
      images: [{ url: `${SITE_URL}/images/abam-lounge-portrait-v2-wide.jpg`, width: 1200, height: 628, alt: `${decoded} 아밤 1:1 방문 홈케어` }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${decoded} — 아밤(Abam.kr) 1:1 방문 홈케어`,
      description: `${decoded} 매일 19:00 ~ 익일 05:00 운영.`,
      images: [`${SITE_URL}/images/abam-lounge-portrait-v2-wide.jpg`],
    },
    other: {
      "geo.region": findGeoLocation(decoded).region,
      "geo.placename": findGeoLocation(decoded).placename,
      "geo.position": `${findGeoLocation(decoded).lat};${findGeoLocation(decoded).lng}`,
      "ICBM": `${findGeoLocation(decoded).lat}, ${findGeoLocation(decoded).lng}`,
    },
  };
}

export default async function SeoLandingPage({ params }: Props) {
  const { keyword } = await params;
  let decoded = keyword;
  try {
    decoded = decodeURIComponent(keyword).replace(/-/g, " ");
  } catch {
    permanentRedirect('/');
  }
  if (!isServedKeyword(decoded)) {
    permanentRedirect('/');
  }
  const variantRedirect = redirectPathFor(decoded);
  if (variantRedirect) {
    permanentRedirect(variantRedirect);
  }
  const data = generateSeoPageData(keyword);
  const district = data.district;
  const unique = generateUniqueSeoSections(decoded);
  const canonicalUrl = `${SITE_URL}${canonicalPathFor(decoded)}`;
  const heroImg = pickSeoHeroImage(decoded);
  const isHomethaiPage = /홈타이/.test(decoded);

  const hubLinks = DISTRICTS.map((d) => hubKeywordFor(d)).filter((k) => k !== decoded);
  const relatedKeywords = Array.from(
    new Set([...data.relatedKeywords, ...hubLinks, ...INDEXABLE_KEYWORDS.slice(0, 12)]),
  )
    .filter((k) => k !== decoded)
    .slice(0, 24);

  const localFaq = unique.faqs;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      name: `${decoded} — 아밤(Abam.kr) 1:1 방문 홈케어`,
      description: data.description,
      url: canonicalUrl,
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "아름다운밤 홈타이", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "서비스 지역", item: `${SITE_URL}/keywords` },
          { "@type": "ListItem", position: 3, name: decoded, item: canonicalUrl },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": ["HealthAndBeautyBusiness", "LocalBusiness"],
      "@id": `${SITE_URL}/#business`,
      name: `아밤 홈타이 — ${decoded}`,
      alternateName: [`${decoded} 홈타이`, `${decoded} 출장마사지`, "아밤 홈타이", "아름다운밤 홈타이"],
      description: `${decoded} 지역 1:1 방문 홈케어. 자택·호텔 방문, 매일 19:00 ~ 익일 05:00 운영.`,
      url: SITE_URL,
      image: `${SITE_URL}/images/abam-lounge-portrait-v2-wide.jpg`,
      telephone: PHONE_NUM,
      geo: {
        "@type": "GeoCoordinates",
        latitude: findGeoLocation(decoded).lat,
        longitude: findGeoLocation(decoded).lng,
      },
      areaServed: district
        ? [
            { "@type": "AdministrativeArea", name: district.city ? `${district.city} ${district.gu}` : `서울특별시 ${district.gu}` },
            ...district.areas.map((a) => ({ "@type": "AdministrativeArea", name: a })),
            ...district.stations.map((s) => ({ "@type": "Place", name: `${s} 인근` })),
          ]
        : [
            { "@type": "AdministrativeArea", name: findGeoLocation(decoded).placename },
            { "@type": "AdministrativeArea", name: "서울·경기 전역" },
          ],
      priceRange: "₩70,000 - ₩160,000",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        opens: "19:00",
        closes: "05:00",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: localFaq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#080c16", color: "#f8fafc", fontFamily: '-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", "Pretendard", sans-serif', WebkitFontSmoothing: "antialiased" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. 상단 클린 헤더 */}
      <header style={{ background: "rgba(8,12,22,0.96)", backdropFilter: "blur(14px)", borderBottom: "1px solid #1e293b", position: "sticky", top: 0, zIndex: 50 }}>
        <div className="abam-sub-header-inner" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "4px" }}>
          <AbamBrandLogo size="header" />
          <div style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
            <Link href="/guide" style={{ fontSize: "11px", color: "#cbd5e1", fontWeight: 700, textDecoration: "none", padding: "5px 7px", borderRadius: "7px", backgroundColor: "#141c2e", border: "1px solid #28354d", whiteSpace: "nowrap" }}>
              가이드
            </Link>
            <Link href="/keywords" style={{ fontSize: "11px", color: "#cbd5e1", fontWeight: 700, textDecoration: "none", padding: "5px 7px", borderRadius: "7px", backgroundColor: "#141c2e", border: "1px solid #28354d", whiteSpace: "nowrap" }}>
              지역
            </Link>
            <Link href="/" style={{ fontSize: "11px", color: "#080c16", fontWeight: 900, textDecoration: "none", padding: "5px 9px", borderRadius: "7px", background: "linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)", whiteSpace: "nowrap" }}>
              메인홈
            </Link>
          </div>
        </div>
      </header>

      {/* 실시간 KST 배차 상단 배너 */}
      <RegionLiveStatusBanner hubName={decoded} />

      {/* 2. 본문 컨테이너 (PC 1180px 다단 레이아웃 / 모바일 1단) */}
      <main className="abam-sub-container">
        <nav aria-label="breadcrumb" style={{ marginBottom: "16px" }}>
          <ol style={{ display: "flex", gap: "6px", listStyle: "none", margin: 0, padding: 0, fontSize: "12.5px", color: "#94a3b8", flexWrap: "wrap" }}>
            <li><Link href="/" style={{ color: "#94a3b8", textDecoration: "none" }}>홈</Link></li>
            <li>›</li>
            <li><Link href="/keywords" style={{ color: "#94a3b8", textDecoration: "none" }}>서비스 지역</Link></li>
            <li>›</li>
            <li style={{ color: "#eec14b", fontWeight: 800 }}>{decoded}</li>
          </ol>
        </nav>

        {data.isCompetitor && (
          <div style={{
            background: "rgba(15, 22, 38, 0.95)",
            border: "1px solid rgba(238, 193, 75, 0.35)",
            borderRadius: "14px",
            padding: "14px 18px",
            marginBottom: "18px",
            fontSize: "13px",
            lineHeight: 1.65,
            color: "#cbd5e1",
          }}>
            <div style={{ fontWeight: 800, fontSize: "13.5px", color: "#fde047", marginBottom: "4px" }}>
              안내: {decoded} 검색 고객님을 위한 서비스 안내
            </div>
            본 페이지는 <strong>{decoded}</strong> 검색 방문자분들께 정찰 코스 및 안전 이용 기준을 안내해 드립니다. 저희는 독자 브랜드 <strong style={{ color: "#ffffff" }}>아밤(Abam.kr)</strong>으로 운영되며 선입금 없는 <strong style={{ color: "#34d399" }}>100% 대면결제</strong> 원칙을 준수합니다.
          </div>
        )}

        {/* 상단 히어로 (PC 2컬럼 / 모바일 1컬럼) */}
        <section className="abam-sub-hero-2col" style={{ marginBottom: "32px" }}>
          {/* 좌측: 16:9 비주얼 & 메인 타이틀 카드 */}
          <div style={{ borderRadius: "18px", overflow: "hidden", border: "1px solid #1e293b", background: "#0f1626", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 16px 40px rgba(0,0,0,0.45)" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", minHeight: "220px", background: "#0b1120" }}>
              <Image
                src={heroImg}
                alt={`${decoded} 아밤 홈타이 20대 전문 관리사 1:1 방문 케어`}
                fill
                sizes="(max-width: 1023px) 100vw, 640px"
                style={{ objectFit: "cover", objectPosition: "center 20%" }}
                priority
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,12,22,0.95) 0%, rgba(8,12,22,0.35) 60%, transparent 100%)" }} />
              <div style={{ position: "absolute", top: "14px", left: "16px", display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(8,12,22,0.86)", border: "1px solid rgba(238,193,75,0.45)", borderRadius: "999px", padding: "5px 12px", fontSize: "11.5px", fontWeight: 800, color: "#eec14b" }}>
                <span>🛡️</span>
                <span>선입금 0원 · 100% 대면결제</span>
              </div>
              <div style={{ position: "absolute", bottom: "16px", left: "18px", right: "18px", color: "#ffffff" }}>
                <div style={{ fontSize: "12.5px", fontWeight: 800, color: "#fde047", marginBottom: "4px" }}>
                  {district ? `${district.city ? `${district.city} ` : "서울특별시 "}${district.gu} (${district.areas.slice(0, 3).join("·")}) 평균 ${district.eta} 방문` : `${data.region} 자택 · 오피스텔 · 호텔 25~35분 신속 방문`}
                </div>
                <h1 style={{ fontSize: "clamp(20px, 2.3vw, 28px)", fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.3, margin: 0, color: "#ffffff", wordBreak: "keep-all" }}>
                  {data.h1}
                </h1>
              </div>
            </div>

            <div style={{ padding: "12px 16px", background: "#0f1626", borderTop: "1px solid #1e293b", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "#fde047", fontWeight: 800 }}>
                <span>💰 타이 7만~ · 아로마 8만~ · 스페셜 13만~</span>
                <span style={{ color: "#34d399" }}>⚡ {district ? `${district.eta} 도착` : "25~35분 도착"}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <button
                  type="button"
                  data-abam-open-modal="true"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "5px",
                    height: "44px",
                    background: "linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)",
                    color: "#080c16",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: 900,
                    fontSize: "13.5px",
                    cursor: "pointer",
                  }}
                >
                  <span>💬</span>
                  <span>30초 문자예약</span>
                </button>
                <a
                  href={PHONE_TEL}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "5px",
                    height: "44px",
                    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                    border: "1px solid #34d399",
                    color: "#ffffff",
                    borderRadius: "10px",
                    fontWeight: 900,
                    fontSize: "13.5px",
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  <span>📞</span>
                  <span>전화 즉시연결</span>
                </a>
              </div>
            </div>
          </div>

          {/* 우측: 안심 인증 & 직통 예약 컨시어지 패널 */}
          <div style={{ borderRadius: "18px", border: "1.5px solid rgba(238, 193, 75, 0.4)", background: "linear-gradient(180deg, #10192e 0%, #0b1120 100%)", padding: "22px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "16px", boxShadow: "0 16px 40px rgba(0,0,0,0.45)" }}>
            <div>
              <div style={{ padding: "12px 14px", background: "linear-gradient(135deg, rgba(6,78,59,0.5) 0%, rgba(15,23,42,0.85) 100%)", border: "1px solid #10b981", borderRadius: "12px", marginBottom: "16px" }}>
                <div style={{ fontSize: "16px", fontWeight: 900, color: "#fde047", marginBottom: "4px", letterSpacing: "-0.02em" }}>
                  아름다운밤 홈타이 · 아밤 홈타이
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px", flexWrap: "wrap", marginBottom: "4px" }}>
                  <span style={{ fontSize: "13px", fontWeight: 900, color: "#ffffff" }}>🛡️ 공식 인증 배차: {decoded}</span>
                  <span style={{ background: "#10b981", color: "#022c22", fontSize: "10.5px", fontWeight: 900, padding: "2px 7px", borderRadius: "999px" }}>예약금 0원 보증</span>
                </div>
                <p style={{ fontSize: "12px", color: "#a7f3d0", margin: 0, lineHeight: 1.5, wordBreak: "keep-all" }}>
                  관리사 도착 후 직접 현장 확인 뒤 현금·계좌이체·카드로 결제합니다. 사전 입금 요구는 일체 없습니다.
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#94a3b8", marginBottom: "2px" }}>예약 및 상담 직통 (연중무휴)</div>
                  <a href={PHONE_TEL} style={{ fontSize: "26px", fontWeight: 900, color: "#eec14b", letterSpacing: "-0.02em", lineHeight: 1.15, textDecoration: "none", display: "inline-block" }}>{PHONE_NUM}</a>
                </div>
                <div style={{ fontSize: "12px", color: "#cbd5e1", textAlign: "right", lineHeight: 1.5 }}>
                  <strong style={{ color: "#fde047" }}>매일 19:00 ~ 05:00</strong><br />
                  연중무휴 정상 영업
                </div>
              </div>

              <div style={{ background: "#0c1322", border: "1px solid #24324d", borderRadius: "10px", padding: "10px 12px", fontSize: "12px", color: "#cbd5e1", lineHeight: 1.55, wordBreak: "keep-all" }}>
                <strong style={{ color: "#eec14b" }}>안심 안내 (서버 미저장):</strong> 아래 문자 간편예약 버튼을 눌러 주소·코스를 선택하시면 휴대폰 문자창에 자동 완성됩니다.
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button
                type="button"
                data-abam-open-modal="true"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  height: "50px",
                  background: "linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)",
                  color: "#080c16",
                  border: "none",
                  borderRadius: "11px",
                  fontWeight: 900,
                  fontSize: "14.5px",
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(238, 193, 75, 0.35)",
                }}
              >
                <span>💬</span>
                <span>문자 간편예약</span>
              </button>
              <a
                href={PHONE_TEL}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  height: "50px",
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  border: "1px solid #34d399",
                  color: "#ffffff",
                  borderRadius: "11px",
                  fontWeight: 900,
                  fontSize: "14.5px",
                  textDecoration: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(16, 185, 129, 0.3)",
                }}
              >
                <span>📞</span>
                <span>전화 즉시예약</span>
              </a>
            </div>
          </div>
        </section>

        {/* 검색 스니펫 최적화 서술형 도입부 (본문 최상단 2문장) */}
        <section style={{ marginBottom: "28px", background: "#0f1626", border: "1px solid #1e293b", borderRadius: "14px", padding: "18px 20px" }}>
          <p style={{ margin: 0, fontSize: "14.5px", lineHeight: 1.75, color: "#e2e8f0", wordBreak: "keep-all" }}>
            {data.description} 야간·심야 시간대(19:00~05:00)에도 불필요한 예약금이나 선입금 없이 100% 대면결제로 안심하고 이용하실 수 있습니다.
          </p>
        </section>

        {isHomethaiPage && (
          <section style={{ marginBottom: "28px", background: "#0f1626", border: "1px solid rgba(238,193,75,0.3)", borderRadius: "14px", padding: "18px 20px" }}>
            <h2 style={{ fontSize: "17px", fontWeight: 900, color: "#fde047", margin: "0 0 8px 0" }}>
              {decoded} 방문 세팅 안내 (준비물 0원 · 위생 매트 지참)
            </h2>
            <p style={{ margin: 0, fontSize: "13.5px", lineHeight: 1.7, color: "#cbd5e1", wordBreak: "keep-all" }}>
              {decoded} 이용 시 고객님께서 따로 준비하실 물품은 전혀 없습니다. 20대 전문 관리사가 1회용 위생 시트, 천연 아로마 오일, 대형 타월을 직접 지참하여 {district ? `${district.gu} 내 자택·아파트·오피스텔·호텔` : "자택·호텔"} 어디든 편안하게 케어해 드립니다.
            </p>
          </section>
        )}

        {/* {decoded} 현장 이용 신뢰 안내 갤러리 (이미지 3열) */}
        <section style={{ marginBottom: "36px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
            <h2 style={{ fontSize: "21px", fontWeight: 900, color: "#ffffff", margin: 0, borderLeft: "4px solid #34d399", paddingLeft: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span>🛡️</span> {decoded} 현장 결제·위생 안내 ({district ? district.gu : data.region})
            </h2>
            <span style={{ fontSize: "12.5px", color: "#eec14b", fontWeight: 800, background: "rgba(238,193,75,0.12)", border: "1px solid rgba(238,193,75,0.35)", padding: "4px 10px", borderRadius: "999px" }}>
              {district ? `${district.eta} 내 방문 · 대면결제` : "예약금 0원 · 대면결제"}
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
            {/* 카드 1 */}
            <div style={{ background: "#0f1626", border: "1px solid #1e293b", borderRadius: "16px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", minHeight: "180px" }}>
                <Image
                  src="/images/cash.jpg"
                  alt={`${decoded} 현장 대면결제 및 카드 단말기 안내`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 380px"
                  style={{ objectFit: "cover" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,12,22,0.88) 0%, transparent 60%)" }} />
                <span style={{ position: "absolute", bottom: "10px", left: "12px", fontSize: "11px", fontWeight: 800, color: "#080c16", background: "#eec14b", padding: "3px 8px", borderRadius: "6px" }}>
                  현금·이체·카드 ({district ? district.gu : data.region})
                </span>
              </div>
              <div style={{ padding: "16px" }}>
                <div style={{ fontSize: "15.5px", fontWeight: 800, color: "#ffffff", marginBottom: "6px" }}>
                  {decoded} 선입금 0원 대면결제
                </div>
                <div style={{ fontSize: "12.5px", color: "#94a3b8", lineHeight: 1.6, wordBreak: "keep-all" }}>
                  {district ? `${district.gu}(${district.areas.slice(0, 3).join('·')})` : data.region} 도착 확인 후 현장에서 결제합니다. 카드 결제 시 접수 단계에서 미리 선택해 주세요.
                </div>
              </div>
            </div>

            {/* 카드 2 */}
            <div style={{ background: "#0f1626", border: "1px solid #1e293b", borderRadius: "16px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", minHeight: "180px" }}>
                <Image
                  src="/images/therapist_minseo.jpg"
                  alt={`${decoded} 20대 엄선 테라피스트 배정`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 380px"
                  style={{ objectFit: "cover", objectPosition: "center 20%" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,12,22,0.88) 0%, transparent 60%)" }} />
                <span style={{ position: "absolute", bottom: "10px", left: "12px", fontSize: "11px", fontWeight: 800, color: "#ffffff", background: "#3b82f6", padding: "3px 8px", borderRadius: "6px" }}>
                  실기 검증 · 20대 1:1 케어
                </span>
              </div>
              <div style={{ padding: "16px" }}>
                <div style={{ fontSize: "15.5px", fontWeight: 800, color: "#ffffff", marginBottom: "6px" }}>
                  {district ? `${district.short} 전담 20대 테라피스트` : `${decoded} 전담 20대 관리사`}
                </div>
                <div style={{ fontSize: "12.5px", color: "#94a3b8", lineHeight: 1.6, wordBreak: "keep-all" }}>
                  {district ? `${district.stations.slice(0, 3).join('·')} 거점 인력이 1:1 정숙 케어를 진행합니다.` : "실기 교육을 수료한 20대 테라피스트가 1:1 정숙 케어를 진행합니다."}
                </div>
              </div>
            </div>

            {/* 카드 3 */}
            <div style={{ background: "#0f1626", border: "1px solid #1e293b", borderRadius: "16px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", minHeight: "180px" }}>
                <Image
                  src="/images/flower_spa.jpg"
                  alt={`${decoded} 1회용 위생 시트 및 천연 오일`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 380px"
                  style={{ objectFit: "cover" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,12,22,0.88) 0%, transparent 60%)" }} />
                <span style={{ position: "absolute", bottom: "10px", left: "12px", fontSize: "11px", fontWeight: 800, color: "#ffffff", background: "#10b981", padding: "3px 8px", borderRadius: "6px" }}>
                  매 회 1회용 시트 새 개봉
                </span>
              </div>
              <div style={{ padding: "16px" }}>
                <div style={{ fontSize: "15.5px", fontWeight: 800, color: "#ffffff", marginBottom: "6px" }}>
                  {district ? `${district.stay.split('·')[0]} 침구 보호 위생` : "1회용 위생 매트 & 수용성 오일"}
                </div>
                <div style={{ fontSize: "12.5px", color: "#94a3b8", lineHeight: 1.6, wordBreak: "keep-all" }}>
                  방수 1회용 시트와 수용성 천연 오일을 직접 지참해 {district ? `${district.gu} 숙소·자택` : "자택·호텔"} 침구 오염 없이 산뜻하게 마무리합니다.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 메뉴 · 정찰 가격표 (PC 3열 균등 높이 카드 / 모바일 1열) */}
        <section id="menu-section" style={{ marginBottom: "36px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
            <h2 style={{ fontSize: "21px", fontWeight: 900, color: "#ffffff", margin: 0, borderLeft: "4px solid #eec14b", paddingLeft: "12px" }}>
              {decoded} 시그니처 코스 및 정찰 요금표
            </h2>
            <span style={{ fontSize: "12.5px", color: "#34d399", fontWeight: 800, background: "rgba(16,185,129,0.12)", border: "1px solid rgba(52,211,153,0.35)", padding: "4px 10px", borderRadius: "999px" }}>
              출장비·할증 0원 · 100% 대면결제
            </span>
          </div>

          <div className="abam-sub-courses-3col">
            {COURSES.map((course) => (
              <div
                key={course.id}
                style={{
                  background: course.isFeatured ? "linear-gradient(180deg, #131e36 0%, #0d1426 100%)" : "#0f1626",
                  border: course.isFeatured ? "1.5px solid #eec14b" : "1px solid #1e293b",
                  borderRadius: "18px",
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: course.isFeatured ? "0 12px 32px rgba(238,193,75,0.16)" : "0 8px 24px rgba(0,0,0,0.35)",
                }}
              >
                <div>
                  <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", minHeight: "180px", borderRadius: "12px", overflow: "hidden", marginBottom: "14px", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <Image
                      src={course.img}
                      alt={course.fullTitle}
                      fill
                      sizes="(max-width: 1023px) 100vw, 380px"
                      style={{ objectFit: "cover" }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,12,22,0.9) 0%, transparent 65%)" }} />
                    <span style={{ position: "absolute", bottom: "10px", left: "12px", fontSize: "11px", fontWeight: 800, color: course.isFeatured ? "#080c16" : "#fde047", background: course.isFeatured ? "#eec14b" : "rgba(8,12,22,0.88)", padding: "3px 10px", borderRadius: "999px", border: "1px solid rgba(238,193,75,0.45)" }}>
                      {course.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "18.5px", fontWeight: 900, color: "#ffffff", margin: "0 0 6px 0" }}>
                    {course.fullTitle}
                  </h3>
                  <p style={{ fontSize: "13px", lineHeight: 1.6, color: "#94a3b8", margin: "0 0 14px 0", wordBreak: "keep-all" }}>
                    {course.desc}
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
                    {course.prices.map((p) => (
                      <button
                        key={p.time}
                        type="button"
                        data-abam-course={p.modalVal}
                        style={{
                          padding: "10px 12px",
                          borderRadius: "10px",
                          border: p.isBest ? "1.5px solid rgba(238,193,75,0.65)" : "1px solid #24324d",
                          background: p.isBest ? "rgba(238,193,75,0.12)" : "#141d31",
                          color: "#ffffff",
                          fontSize: "13.5px",
                          fontWeight: 800,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                          <span>{p.time} 코스</span>
                          {p.isBest && (
                            <span style={{ fontSize: "10px", fontWeight: 900, background: "#eec14b", color: "#080c16", padding: "1px 6px", borderRadius: "4px" }}>
                              인기추천
                            </span>
                          )}
                        </span>
                        <span style={{ color: p.isBest ? "#fde047" : "#f8fafc", fontSize: "15.5px", fontWeight: 900 }}>
                          {p.price}
                        </span>
                      </button>
                    ))}
                    {course.id === "special" && (
                      <div style={{ fontSize: "11.5px", color: "#a5b4fc", background: "rgba(49,46,129,0.28)", border: "1px solid rgba(129,140,248,0.3)", borderRadius: "8px", padding: "7px 10px", textAlign: "center", lineHeight: 1.45 }}>
                        ※ 완성도 높은 건식+아로마 스페셜 케어를 위해 90분·120분 코스로만 운영됩니다.
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  data-abam-course={course.defaultCourse}
                  style={{
                    width: "100%",
                    height: "46px",
                    borderRadius: "10px",
                    border: course.isFeatured ? "none" : "1px solid rgba(238,193,75,0.5)",
                    background: course.isFeatured ? "linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)" : "#162033",
                    color: course.isFeatured ? "#080c16" : "#fde047",
                    fontWeight: 900,
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                >
                  💬 {course.code} 간편예약 선택
                </button>
              </div>
            ))}
          </div>

          {/* 전원 20대 1:1 전담 & 연락처 저장 바 */}
          <div style={{ marginTop: "16px", padding: "16px 18px", borderRadius: "14px", background: "linear-gradient(135deg, #0f172a 0%, #0b1120 100%)", border: "1px solid rgba(238,193,75,0.35)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <div style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: 1.55 }}>
              <strong style={{ color: "#fde047" }}>👑 전원 20대 전문 관리사 · 1:1 전담 방문</strong> · 선입금 0원 · 100% 대면결제 (매일 19:00~05:00)
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <a
                href="/vcard"
                download="Abam-HomeCare-01075902239.vcf"
                style={{ padding: "9px 13px", borderRadius: "9px", border: "1px solid rgba(96,165,250,0.45)", background: "rgba(30,58,138,0.35)", color: "#93c5fd", fontSize: "12px", fontWeight: 800, textDecoration: "none" }}
              >
                📱 연락처 저장 (.vcf)
              </a>
            </div>
          </div>
        </section>

        {/* 코스 요약 비교표 */}
        <section style={{ marginBottom: "36px", background: "#0f1626", border: "1px solid #1e293b", borderRadius: "16px", padding: "22px 20px" }}>
          <h2 style={{ fontSize: "18px", fontWeight: 900, color: "#ffffff", margin: "0 0 14px 0", borderLeft: "4px solid #eec14b", paddingLeft: "12px" }}>
            코스별 한눈에 비교하기
          </h2>

          <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch", border: "1px solid #24324d", borderRadius: "12px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center", fontSize: "13px", background: "#0b1120" }}>
              <thead>
                <tr style={{ background: "#141d31", borderBottom: "1px solid #24324d" }}>
                  <th style={{ padding: "11px 8px", fontWeight: 800, color: "#94a3b8", width: "19%" }}>구분</th>
                  <th style={{ padding: "11px 8px", fontWeight: 800, color: "#fde047", width: "27%" }}>A코스 (타이)</th>
                  <th style={{ padding: "11px 8px", fontWeight: 800, color: "#34d399", width: "27%" }}>B코스 (아로마)</th>
                  <th style={{ padding: "11px 8px", fontWeight: 800, color: "#a5b4fc", width: "27%" }}>C코스 (스페셜)</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, rIdx) => (
                  <tr key={rIdx} style={{ borderBottom: rIdx === COMPARISON_ROWS.length - 1 ? "none" : "1px solid #1e293b" }}>
                    <td style={{ padding: "11px 8px", fontWeight: 800, color: "#cbd5e1", background: "#101829" }}>{row.category}</td>
                    <td style={{ padding: "11px 8px", color: "#e2e8f0" }}>{row.thai}</td>
                    <td style={{ padding: "11px 8px", color: "#e2e8f0" }}>{row.aroma}</td>
                    <td style={{ padding: "11px 8px", color: "#fde047", fontWeight: 800, background: "rgba(238,193,75,0.06)" }}>{row.vip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 지역 배차 분석 & 자주 묻는 질문 (PC 2열 대칭 레이아웃 / 모바일 1열) */}
        <section id="local-guide" className="abam-sub-grid-2col" style={{ marginBottom: "36px", alignItems: "start" }}>
          {/* 좌측: 지역 특화 배차 및 입실 가이드 */}
          <div style={{ background: "#0f1626", border: "1px solid #1e293b", borderRadius: "16px", padding: "22px 20px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 900, color: "#ffffff", margin: "0 0 12px 0", lineHeight: 1.4, borderLeft: "4px solid #eec14b", paddingLeft: "12px", wordBreak: "keep-all" }}>
              {unique.summaryTitle}
            </h2>

            {/* 고유 랜드마크 및 상권 뱃지 */}
            {unique.landmarks && unique.landmarks.length > 0 && (
              <div style={{ marginBottom: "14px", display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {unique.landmarks.map((lm, i) => (
                  <span key={i} style={{ fontSize: "12px", background: "rgba(238,193,75,0.12)", border: "1px solid rgba(238,193,75,0.32)", color: "#fde047", padding: "4px 10px", borderRadius: "999px", fontWeight: 700 }}>
                    📍 {lm}
                  </span>
                ))}
              </div>
            )}

            <div style={{ fontSize: "13.5px", color: "#cbd5e1", lineHeight: 1.75 }}>
              {unique.introParagraphs.map((para, i) => (
                <p key={i} style={{ margin: "0 0 12px 0", wordBreak: "keep-all" }}>
                  {para}
                </p>
              ))}
            </div>

            {/* 지역 맞춤 방문 팁 콜아웃 */}
            {unique.tips && unique.tips.length > 0 && (
              <div style={{ marginTop: "14px", marginBottom: "16px", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.28)", borderRadius: "12px", padding: "14px 15px" }}>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "#34d399", marginBottom: "6px" }}>
                  💡 {decoded} 현장 방문 시 참고 팁
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "12.5px", color: "#cbd5e1", lineHeight: 1.6 }}>
                  {unique.tips.map((t, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "6px" }}>
                      <span style={{ color: "#34d399", fontWeight: 800 }}>✓</span>
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginTop: "16px", background: "#141d31", border: "1px solid #263552", borderRadius: "12px", padding: "16px" }}>
              <h3 style={{ fontSize: "14.5px", fontWeight: 800, color: "#fde047", margin: "0 0 10px 0" }}>
                {unique.dispatchHighlightTitle}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "13px", color: "#cbd5e1", lineHeight: 1.6 }}>
                {unique.dispatchBullets.map((b, idx) => (
                  <div key={idx} style={{ paddingLeft: "10px", borderLeft: "2px solid #eec14b", wordBreak: "keep-all" }}>
                    <div style={{ fontWeight: 800, color: "#ffffff", marginBottom: "2px" }}>{b.label}</div>
                    <div>{b.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: "14px", background: "#141d31", border: "1px solid #263552", borderRadius: "12px", padding: "16px" }}>
              <h3 style={{ fontSize: "14.5px", fontWeight: 800, color: "#fde047", margin: "0 0 8px 0" }}>
                {unique.courseMatchTitle}
              </h3>
              <p style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: 1.68, margin: "0 0 12px 0", wordBreak: "keep-all" }}>
                {unique.courseMatchText}
              </p>
              <h4 style={{ fontSize: "13.5px", fontWeight: 800, color: "#34d399", margin: "0 0 8px 0" }}>
                {unique.accessChecklistTitle}
              </h4>
              <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "12.5px", color: "#cbd5e1", lineHeight: 1.6 }}>
                {unique.accessChecklist.map((item, idx) => (
                  <li key={idx} style={{ wordBreak: "keep-all" }}>{item}</li>
                ))}
              </ul>
            </div>

            {district && (
              <div style={{ marginTop: "14px", background: "#141d31", border: "1px solid rgba(52,211,153,0.3)", borderRadius: "12px", padding: "16px" }}>
                <h3 style={{ fontSize: "14.5px", fontWeight: 800, color: "#34d399", margin: "0 0 10px 0" }}>
                  {district.city ? `${district.city} ` : "서울특별시 "}{district.gu} 세부 생활권별 배차 · 입실 안내
                </h3>
                <p style={{ fontSize: "12.5px", color: "#cbd5e1", lineHeight: 1.65, margin: "0 0 10px 0", wordBreak: "keep-all" }}>
                  {district.gu} 권역은 <strong style={{ color: "#ffffff" }}>{district.stations.join(" · ")}</strong> 교통축을 중심으로 {district.note}. {district.stay} 환경 특성상 도착 예상 시각은 평균 <strong style={{ color: "#fde047" }}>{district.eta}</strong> 수준으로 배차됩니다.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "8px" }}>
                  {district.areas.map((areaName, aIdx) => (
                    <div key={areaName} style={{ background: "#0e1526", border: "1px solid #22304d", borderRadius: "9px", padding: "9px 11px", fontSize: "12px", color: "#cbd5e1", lineHeight: 1.55, wordBreak: "keep-all" }}>
                      <strong style={{ color: "#eec14b", display: "block", marginBottom: "2px" }}>{district.gu} {areaName}</strong>
                      <span>
                        {aIdx % 2 === 0
                          ? `${areaName} 자택·오피스텔·숙소 도착 후 대면결제 (예약 시 공동현관/출구 번호 안내 권장)`
                          : `${areaName} 일대 ${district.eta} 순환 이동 · ${district.stations[aIdx % district.stations.length] || district.short} 인접 우선 배차`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 우측: 자주 묻는 질문 카드 */}
          <div style={{ background: "#0f1626", border: "1px solid #1e293b", borderRadius: "16px", padding: "22px 20px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: 900, color: "#ffffff", margin: "0 0 14px 0", borderLeft: "4px solid #34d399", paddingLeft: "12px" }}>
              {decoded} 자주 묻는 질문 (FAQ)
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {localFaq.map((f) => (
                <div key={f.q} style={{ background: "#141d31", border: "1px solid #24324d", borderRadius: "12px", padding: "14px 15px", wordBreak: "keep-all" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "6px", marginBottom: "6px" }}>
                    <span style={{ fontWeight: 900, color: "#fde047", fontSize: "13.5px", flexShrink: 0 }}>Q.</span>
                    <h4 style={{ fontSize: "13.5px", fontWeight: 800, color: "#ffffff", margin: 0, lineHeight: 1.45 }}>{f.q}</h4>
                  </div>
                  <div style={{ paddingLeft: "20px", fontSize: "13px", color: "#cbd5e1", lineHeight: 1.65 }}>
                    {f.a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 인근 서비스 지역 (PC 6열 / 태블릿 4열 / 모바일 3열 균등 그리드) */}
        <section style={{ padding: "22px 20px", background: "#0f1626", border: "1px solid #1e293b", borderRadius: "16px", marginBottom: "28px" }}>
          <div style={{ fontSize: "16px", fontWeight: 900, color: "#ffffff", marginBottom: "12px" }}>
            인근 서비스 지역 바로가기
          </div>
          <div className="abam-sub-pills-grid">
            {relatedKeywords.map((kw) => (
              <Link
                key={kw}
                href={`/seo/${encodeURIComponent(kw.replace(/\s+/g, "-"))}`}
                style={{
                  fontSize: "12.5px",
                  color: "#e2e8f0",
                  backgroundColor: "#141d31",
                  border: "1px solid #24324d",
                  borderRadius: "8px",
                  padding: "8px 6px",
                  textAlign: "center",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  fontWeight: 600,
                }}
              >
                {kw}
              </Link>
            ))}
          </div>
        </section>

        {/* 푸터 */}
        <footer style={{ padding: "16px 0 8px", borderTop: "1px solid #1e293b", fontSize: "12px", color: "#94a3b8", lineHeight: 1.7 }}>
          <div style={{ fontWeight: 800, color: "#ffffff", fontSize: "13px", marginBottom: "3px" }}>
            아밤 (Abam.kr) · 서울·경기·인천 1:1 방문 홈케어 공식 안내
          </div>
          <div>예약 및 상담 직통: {PHONE_NUM} · 매일 19:00 ~ 익일 05:00 운영</div>
          <div>정찰 코스: A코스(로얄 타이 60/90/120분) · B코스(힐링 아로마 60/90/120분) · C코스(스페셜 건식타이+힐링아로마 90/120분)</div>
          <div style={{ marginTop: "6px", color: "#64748b", fontSize: "11.5px" }}>
            독립 서비스 안내: 아밤(Abam.kr)은 독립적으로 운영되는 1:1 방문 홈케어 서비스이며, 본 페이지에 안내된 호텔·아파트·상권 또는 타 브랜드와 제휴·공식 운영 관계가 없습니다. 호텔 및 지역명은 방문 가능 구역 안내 목적에만 사용됩니다.
          </div>
          <div style={{ marginTop: "4px", color: "#64748b", fontSize: "11.5px" }}>
            운영 사업자: 제이에이치스토어 · 대표자: 양정호 · 사업자등록번호: 541-09-03234 · 직통문의: {PHONE_NUM}
          </div>
        </footer>

      </main>

      <AbamBottomBookingBar regionHint={decoded} />
    </div>
  );
}
