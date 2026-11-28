import { MetadataRoute } from 'next';
import { DISTRICTS } from '../lib/region-data';
import { SEOUL_ALL_DONGS, GYEONGGI_ALL_DONGS } from '../lib/seoul-gyeonggi-metro-db';
import { GUIDES } from '../lib/guides';

const BASE_URL = 'https://abam.kr';
const LAST_MODIFIED = new Date();

// ── 1. 핵심 메인 & 규정 페이지 (Priority 1.0) ──────────────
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
  const addedUrls = new Set<string>();

  // ── 2. 전국 최상위 마스터 검색어 (Priority 1.0) ──────────────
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

  const masterPages: MetadataRoute.Sitemap = masterKeywords.map((k) => {
    const url = `${BASE_URL}/seo/${encodeURIComponent(k)}`;
    addedUrls.add(url);
    return {
      url,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'always',
      priority: 1.0,
    };
  });

  // ── 3. 수도권 56개 전 핵심 자치구·시·군 거점 허브 (Priority 0.95) ──
  const districtPages: MetadataRoute.Sitemap = [];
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

  // ── 4. 서울 234개 + 경기 267개 = 총 501개 전역 핵심 동(Dong) 롱테일 (Priority 0.9) ──
  // 고객이 실제로 투숙/거주하는 구체적인 '동 단위' 검색어 전수 커버
  const dongPages: MetadataRoute.Sitemap = [];
  const allDongs = [...SEOUL_ALL_DONGS, ...GYEONGGI_ALL_DONGS];

  for (const dong of allDongs) {
    const dongKw = `${dong}출장마사지`;
    const url = `${BASE_URL}/seo/${encodeURIComponent(dongKw)}`;
    if (!addedUrls.has(url)) {
      addedUrls.add(url);
      dongPages.push({
        url,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'daily',
        priority: 0.9,
      });
    }
  }

  // ── 5. 실전 안심 이용 가이드 페이지 (Priority 0.85) ──────────────
  const guidePages: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${BASE_URL}/guide/${g.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...CORE_PAGES, ...masterPages, ...districtPages, ...dongPages, ...guidePages];
}
