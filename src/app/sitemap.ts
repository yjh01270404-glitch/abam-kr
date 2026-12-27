import { MetadataRoute } from 'next';
import { isIndexableKeyword } from '../lib/seo-keywords';

const BASE_URL = 'https://abam.kr';
const LAST_MODIFIED = new Date('2026-12-28T02:40:00+09:00');

// 크롤링 예산 분산 방지: 구글 색인이 안정될 때까지 핵심 거점 28개 URL에만 사이트맵 집중
const CORE_PAGES: MetadataRoute.Sitemap = [
  { url: `${BASE_URL}/`,                         lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 1.0 },
  { url: `${BASE_URL}/gangnam`,                  lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 1.0 },
  { url: `${BASE_URL}/regions/seoul`,           lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.95 },
  { url: `${BASE_URL}/regions/gyeonggi-south`,  lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.95 },
  { url: `${BASE_URL}/regions/gyeonggi-north`,  lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.95 },
  { url: `${BASE_URL}/regions/incheon-bucheon`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.95 },
  { url: `${BASE_URL}/guide`,                   lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.85 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const addedUrls = new Set<string>();

  const pushSeo = (list: MetadataRoute.Sitemap, kw: string, priority: number) => {
    if (!isIndexableKeyword(kw)) return;
    const url = `${BASE_URL}/seo/${encodeURIComponent(kw)}`;
    if (addedUrls.has(url)) return;
    addedUrls.add(url);
    list.push({ url, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority });
  };

  const masterKeywords = [
    '서울출장마사지',
    '서울홈타이',
    '경기출장마사지',
    '인천출장마사지',
  ];
  const masterPages: MetadataRoute.Sitemap = [];
  for (const k of masterKeywords) pushSeo(masterPages, k, 1.0);

  const priorityDistrictKeywords = [
    // 서울 핵심 거점
    '강남출장마사지',
    '강남홈타이',
    '서초출장마사지',
    '송파출장마사지',
    '마포출장마사지',
    '영등포출장마사지',
    '용산출장마사지',
    '종로출장마사지',
    // 경기 핵심 거점 (대표님 지정 9시 + 인천 위 포함)
    '김포출장마사지',
    '부천출장마사지',
    '의정부출장마사지',
    '남양주출장마사지',
    '안양출장마사지',
    '성남출장마사지',
    '구리출장마사지',
    '용인출장마사지',
    '고양출장마사지',
  ];
  const districtPages: MetadataRoute.Sitemap = [];
  for (const k of priorityDistrictKeywords) pushSeo(districtPages, k, 0.9);

  return [...CORE_PAGES, ...masterPages, ...districtPages];
}
