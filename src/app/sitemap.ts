import { MetadataRoute } from 'next';
import { DISTRICTS } from '../lib/region-data';
import { SEOUL_DISTRICT_ROUTES } from '../lib/seoul-district-routes';
import { GUIDES } from '../lib/guides';
import { INDEXABLE_KEYWORDS, isIndexableKeyword } from '../lib/seo-keywords';

const BASE_URL = 'https://abam.kr';
// 매 빌드마다 바뀌는 new Date() 를 쓰면 모든 URL 이 매번 "방금 수정"으로 보여 구글이 lastmod 를 무시한다.
// 실제로 콘텐츠를 손본 날짜로 고정하고, 의미 있는 수정이 있을 때만 갱신한다.
const LAST_MODIFIED = new Date('2026-12-13T04:00:00+09:00');

// ── 1. 핵심 메인 & 규정 페이지 ──────────────
const CORE_PAGES: MetadataRoute.Sitemap = [
  { url: `${BASE_URL}/`,                         lastModified: LAST_MODIFIED, changeFrequency: 'weekly',  priority: 1.0 },
  { url: `${BASE_URL}/gangnam`,                  lastModified: LAST_MODIFIED, changeFrequency: 'weekly',  priority: 1.0 },
  ...SEOUL_DISTRICT_ROUTES.map((r) => ({
    url: `${BASE_URL}/${r.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  })),
  { url: `${BASE_URL}/keywords`,                lastModified: LAST_MODIFIED, changeFrequency: 'weekly',  priority: 0.95 },
  { url: `${BASE_URL}/regions/seoul`,           lastModified: LAST_MODIFIED, changeFrequency: 'weekly',  priority: 0.95 },
  { url: `${BASE_URL}/regions/gyeonggi-south`,  lastModified: LAST_MODIFIED, changeFrequency: 'weekly',  priority: 0.95 },
  { url: `${BASE_URL}/regions/gyeonggi-north`,  lastModified: LAST_MODIFIED, changeFrequency: 'weekly',  priority: 0.95 },
  { url: `${BASE_URL}/regions/incheon-bucheon`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly',  priority: 0.95 },
  { url: `${BASE_URL}/guide`,                   lastModified: LAST_MODIFIED, changeFrequency: 'weekly',  priority: 0.9 },
  { url: `${BASE_URL}/support`,                 lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.4 },
  { url: `${BASE_URL}/terms`,                   lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.2 },
  { url: `${BASE_URL}/privacy`,                 lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const addedUrls = new Set<string>();

  // 사이트맵에는 "문서당 대표 URL 1개"만 넣는다. (서비스어 변형 301 · 상권 canonical 통합 URL 은 제외)
  const pushSeo = (list: MetadataRoute.Sitemap, kw: string, priority: number) => {
    if (!isIndexableKeyword(kw)) return;
    const url = `${BASE_URL}/seo/${encodeURIComponent(kw)}`;
    if (addedUrls.has(url)) return;
    addedUrls.add(url);
    list.push({ url, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority });
  };

  // ── 2. 대표 마스터 검색어 ──────────────
  const masterKeywords = [
    '서울출장마사지',
    '서울홈타이',
    '경기출장마사지',
    '인천출장마사지',
    '호텔출장마사지',
    '출장마사지가격표',
    '심야출장마사지',
    '대면결제출장마사지',
    '아밤출장마사지',
  ];
  const masterPages: MetadataRoute.Sitemap = [];
  for (const k of masterKeywords) pushSeo(masterPages, k, 1.0);

  // ── 3. 서울·경기 자치구/시 거점 허브 ──────────────
  const districtPages: MetadataRoute.Sitemap = [];
  for (const d of DISTRICTS) {
    pushSeo(districtPages, `${d.short}출장마사지`, 0.9);
    pushSeo(districtPages, `${d.short}홈타이`, 0.85);
  }

  // ── 4. 나머지 색인 허용 핵심 상권·호텔·단지·헤드 키워드 전체 ──────────────
  const additionalIndexablePages: MetadataRoute.Sitemap = [];
  for (const k of INDEXABLE_KEYWORDS) {
    pushSeo(additionalIndexablePages, k, 0.85);
  }

  // ── 5. 실전 안심 이용 가이드 ──────────────
  const guidePages: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${BASE_URL}/guide/${g.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...CORE_PAGES, ...masterPages, ...districtPages, ...additionalIndexablePages, ...guidePages];
}
