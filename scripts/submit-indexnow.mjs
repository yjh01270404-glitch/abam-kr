/**
 * IndexNow 제출 스크립트 (Naver · Bing · Yandex 실시간 색인 엔진)
 * 사용법: `npm run submit:indexnow`
 * - 키 파일: public/abam1234567890abcdefabcdefabcdef.txt
 */
const HOST = 'abam.kr';
const KEY = 'abam1234567890abcdefabcdefabcdef';
const SITEMAP = `https://${HOST}/sitemap.xml`;

const ENDPOINTS = [
  'https://api.indexnow.org/indexnow',
  'https://www.bing.com/indexnow',
  'https://searchadvisor.naver.com/indexnow'
];

const KEY_METRO_URLS = [
  'https://abam.kr',
  'https://abam.kr/keywords',
  'https://abam.kr/regions/seoul',
  'https://abam.kr/regions/gyeonggi-south',
  'https://abam.kr/regions/gyeonggi-north',
  'https://abam.kr/regions/incheon-bucheon',
  'https://abam.kr/seo/%ED%85%8C%ED%97%A4%EB%9E%80%EB%A1%9C%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EA%B0%95%EB%82%A8%EB%8C%80%EB%A1%9C%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%ED%8C%90%EA%B5%90%EC%97%AD%EB%A1%9C%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EB%8F%99%ED%83%84%EB%8C%80%EB%A1%9C%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EA%B3%A0%EB%8D%95%EA%B5%AD%EC%A0%9C%EB%8C%80%EB%A1%9C%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EB%B0%B1%EC%84%9D%EB%A1%9C%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%BD%98%EB%9E%98%EB%93%9C%ED%98%B8%ED%85%94%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%8B%A0%EB%9D%BC%ED%98%B8%ED%85%94%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%A1%B0%EC%84%A0%ED%8C%B0%EB%A6%AC%EC%8A%A4%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%8B%9C%EA%B7%B8%EB%8B%88%EC%97%98%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EB%B0%98%ED%8F%AC%EC%9E%90%EC%9D%B4%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%95%84%ED%81%AC%EB%A1%9C%EB%A6%AC%EB%B2%84%ED%8C%8C%ED%81%AC%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EB%82%98%EC%9D%B8%EC%9B%90%ED%95%9C%EB%82%A8%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%ED%95%9C%EB%82%A8%EB%8D%94%ED%9E%90%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%9C%A0%EC%97%94%EB%B9%8C%EB%A6%AC%EC%A7%80%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%95%84%ED%81%AC%EB%A1%9C%EC%84%9C%EC%9A%B8%ED%8F%AC%EB%A0%88%EC%8A%A4%ED%8A%B8%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%ED%8A%B8%EB%A6%AC%EB%A7%88%EC%A0%9C%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%ED%97%AC%EB%A6%AC%EC%98%A4%EC%8B%9C%ED%8B%B0%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%84%9C%EC%B4%88%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%97%AD%EC%82%BC%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EB%85%BC%ED%98%84%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%9E%A0%EC%8B%A4%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%ED%8C%90%EA%B5%90%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%9D%B8%EA%B3%84%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EB%8F%99%ED%83%84%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EA%B3%A0%EB%8D%95%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EB%B0%B1%EC%84%9D%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EC%95%BC%EB%8B%B9%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EB%B0%B0%EA%B3%A7%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80',
  'https://abam.kr/seo/%EB%AF%B8%EC%82%AC%EB%8F%99%EC%B6%9C%EC%9E%A5%EB%A7%88%EC%82%AC%EC%A7%80'
];

async function main() {
  console.log('🚀 IndexNow Multi-Engine Push Starting...');
  let urls = [...KEY_METRO_URLS];
  try {
    const xml = await (await fetch(SITEMAP)).text();
    const sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    urls = Array.from(new Set([...urls, ...sitemapUrls]));
  } catch(e) {
    console.log('Sitemap fetch fallback, using internal list');
  }

  console.log(`총 ${urls.length}개 대상 URL 색인 제출 시작`);

  for (const endpoint of ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host: HOST,
          key: KEY,
          keyLocation: `https://${HOST}/${KEY}.txt`,
          urlList: urls.slice(0, 500),
        }),
      });
      console.log(`[${endpoint}] 응답: ${res.status} ${res.statusText}`);
    } catch (err) {
      console.error(`[${endpoint}] 제출 실패:`, err.message);
    }
  }
}

main().catch(console.error);
