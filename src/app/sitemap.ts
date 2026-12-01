import { MetadataRoute } from 'next';
import { DISTRICTS } from '../lib/region-data';
import { GUIDES } from '../lib/guides';
import { isServedKeyword } from '../lib/seo-keywords';

const BASE_URL = 'https://abam.kr';
// 매 빌드마다 바뀌는 new Date() 를 쓰면 모든 URL 이 매번 "방금 수정"으로 보여 구글이 lastmod 를 무시한다.
// 실제로 콘텐츠를 손본 날짜로 고정하고, 의미 있는 수정이 있을 때만 갱신한다.
const LAST_MODIFIED = new Date('2026-12-02T00:00:00+09:00');

// ── 1. 핵심 메인 & 규정 페이지 ──────────────
const CORE_PAGES: MetadataRoute.Sitemap = [
  { url: BASE_URL,                              lastModified: LAST_MODIFIED, changeFrequency: 'weekly',  priority: 1.0 },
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

  // 사이트맵에는 "실제로 200 으로 응답하는" 서울·경기 허브 페이지만 넣는다.
  // (동 단위 500여 개 롱테일은 구글이 '발견됨 - 색인 안 됨'으로 밀어내고 있어 사이트맵에서 제외.
  //  페이지 자체는 그대로 접속 가능하며 내부 링크로 계속 연결된다.)
  const pushSeo = (list: MetadataRoute.Sitemap, kw: string, priority: number) => {
    if (!isServedKeyword(kw)) return;
    const url = `${BASE_URL}/seo/${encodeURIComponent(kw)}`;
    if (addedUrls.has(url)) return;
    addedUrls.add(url);
    list.push({ url, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority });
  };

  // ── 2. 대표 마스터 검색어 ──────────────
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

  // ── 4. 실전 안심 이용 가이드 ──────────────
  const guidePages: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${BASE_URL}/guide/${g.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...CORE_PAGES, ...masterPages, ...districtPages, ...guidePages];
}
