import { MetadataRoute } from 'next';

const PRIVATE_PATHS = [
  '/abam-nightman-2026',
  '/api/',
  '/admin',
  '/mgnt-vault',
  '/login',
  '/register',
  '/messages',
  '/alerts',
  '/diary',
  '/test-banners',
  '/jobs',
  '/job/',
  '/employer',
  '/talent',
  '/community',
  '/business',
  '/property',
  '/map$',
  '/map/',
  '/partnership',
  '/feed',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE_PATHS },
      { userAgent: 'Googlebot-Image', allow: '/', disallow: ['/abam-nightman-2026', '/api/'] },
    ],
    sitemap: ['https://abam.kr/sitemap.xml', 'https://abam.kr/rss.xml'],
    host: 'https://abam.kr',
  };
}
