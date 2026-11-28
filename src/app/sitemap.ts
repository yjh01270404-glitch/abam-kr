import { MetadataRoute } from 'next';
import { DISTRICTS } from '../lib/region-data';
import { GUIDES } from '../lib/guides';

const BASE_URL = 'https://abam.kr';
const LAST_MODIFIED = new Date();

// ── 1. 핵심 허브 & 규정 페이지 (Priority 1.0) ──────────────
const CORE_PAGES: MetadataRoute.Sitemap = [
  { url: BASE_URL,                              lastModified: LAST_MODIFIED, changeFrequency: 'always',  priority: 1.0 },
  { url: `${BASE_URL}/keywords`,                lastModified: LAST_MODIFIED, changeFrequency: 'daily',   priority: 0.95 },
  { url: `${BASE_URL}/regions/seoul`,           lastModified: LAST_MODIFIED, changeFrequency: 'daily',   priority: 0.95 },
  { url: `${BASE_URL}/regions/gyeonggi-south`,  lastModified: LAST_MODIFIED, changeFrequency: 'daily',   priority: 0.95 },
  { url: `${BASE_URL}/regions/gyeonggi-north`,  lastModified: LAST_MODIFIED, changeFrequency: 'daily',   priority: 0.95 },
  { url: `${BASE_URL}/regions/incheon-bucheon`, lastModified: LAST_MODIFIED, changeFrequency: 'daily',   priority: 0.95 },
  { url: `${BASE_URL}/guide`,                   lastModified: LAST_MODIFIED, changeFrequency: 'daily',   priority: 0.9 },
  { url: `${BASE_URL}/support`,                 lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.4 },
  { url: `${BASE_URL}/terms`,                   lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.2 },
  { url: `${BASE_URL}/privacy`,                 lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // ── 2. 수도권 56개 전 핵심 자치구·거점 고유 지역 랜딩 페이지 (Priority 0.95) ──
  // 구글 서치 콘솔 '크롤링됨 - 미색인' 방지를 위해 100% 고유 가이드가 결합된 핵심 지역 페이지 우선 탑재
  const districtPages: MetadataRoute.Sitemap = [];
  const addedUrls = new Set<string>();

  for (const d of DISTRICTS) {
    const primaryKw = `${d.short}출장마사지`;
    const secondaryKw = `${d.short}홈타이`;
    
    for (const kw of [primaryKw, secondaryKw]) {
      const url = `${BASE_URL}/seo/${encodeURIComponent(kw)}`;
      if (!addedUrls.has(url)) {
        addedUrls.add(url);
        districtPages.push({
          url,
          lastModified: LAST_MODIFIED,
          changeFrequency: 'daily',
          priority: 0.95,
        });
      }
    }
  }

  // ── 3. 전국 최상위 마스터 검색어 (Priority 1.0) ──────────────
  const masterKeywords = [
    '출장마사지',
    '출장안마',
    '출장홈타이',
    '홈타이',
    '서울출장마사지',
    '서울출장안마',
    '서울홈타이',
    '경기출장마사지',
    '인천출장마사지',
    '아밤출장마사지'
  ];

  const masterPages: MetadataRoute.Sitemap = masterKeywords.map((k) => ({
    url: `${BASE_URL}/seo/${encodeURIComponent(k)}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'always',
    priority: 1.0,
  }));

  // ── 4. 실전 안심 이용 가이드 페이지 (Priority 0.85) ──────────────
  const guidePages: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${BASE_URL}/guide/${g.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...CORE_PAGES, ...masterPages, ...districtPages, ...guidePages];
}
