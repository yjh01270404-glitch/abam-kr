export interface SeoulDistrictRoute {
  slug: string;
  gu: string;
  neighbors: string[];
}

/**
 * 서울 25개 자치구 루트 URL 매핑 (/gangnam 은 전용 정적 페이지로 별도 유지)
 */
export const SEOUL_DISTRICT_ROUTES: SeoulDistrictRoute[] = [
  { slug: 'seocho', gu: '서초구', neighbors: ['gangnam', 'songpa', 'dongjak', 'yongsan'] },
  { slug: 'songpa', gu: '송파구', neighbors: ['gangnam', 'seocho', 'gangdong', 'gwangjin'] },
  { slug: 'gangdong', gu: '강동구', neighbors: ['songpa', 'gwangjin', 'jungnang', 'gangnam'] },
  { slug: 'mapo', gu: '마포구', neighbors: ['yeongdeungpo', 'seodaemun', 'yongsan', 'eunpyeong'] },
  { slug: 'yongsan', gu: '용산구', neighbors: ['gangnam', 'seocho', 'mapo', 'junggu'] },
  { slug: 'yeongdeungpo', gu: '영등포구', neighbors: ['mapo', 'dongjak', 'guro', 'yangcheon'] },
  { slug: 'seongdong', gu: '성동구', neighbors: ['gangnam', 'gwangjin', 'dongdaemun', 'junggu'] },
  { slug: 'gwangjin', gu: '광진구', neighbors: ['seongdong', 'songpa', 'gangdong', 'jungnang'] },
  { slug: 'dongjak', gu: '동작구', neighbors: ['seocho', 'gwanak', 'yeongdeungpo', 'yongsan'] },
  { slug: 'gwanak', gu: '관악구', neighbors: ['dongjak', 'seocho', 'guro', 'geumcheon'] },
  { slug: 'seodaemun', gu: '서대문구', neighbors: ['mapo', 'eunpyeong', 'jongno', 'junggu'] },
  { slug: 'eunpyeong', gu: '은평구', neighbors: ['seodaemun', 'mapo', 'jongno', 'seongbuk'] },
  { slug: 'jongno', gu: '종로구', neighbors: ['junggu', 'seodaemun', 'seongbuk', 'dongdaemun'] },
  { slug: 'junggu', gu: '중구', neighbors: ['jongno', 'yongsan', 'seongdong', 'dongdaemun'] },
  { slug: 'dongdaemun', gu: '동대문구', neighbors: ['seongdong', 'jungnang', 'seongbuk', 'jongno'] },
  { slug: 'seongbuk', gu: '성북구', neighbors: ['gangbuk', 'dongdaemun', 'jongno', 'nowon'] },
  { slug: 'gangbuk', gu: '강북구', neighbors: ['seongbuk', 'dobong', 'nowon', 'eunpyeong'] },
  { slug: 'dobong', gu: '도봉구', neighbors: ['nowon', 'gangbuk', 'seongbuk', 'jungnang'] },
  { slug: 'nowon', gu: '노원구', neighbors: ['dobong', 'jungnang', 'gangbuk', 'seongbuk'] },
  { slug: 'jungnang', gu: '중랑구', neighbors: ['nowon', 'dongdaemun', 'gwangjin', 'gangdong'] },
  { slug: 'gangseo', gu: '강서구', neighbors: ['yangcheon', 'mapo', 'yeongdeungpo', 'guro'] },
  { slug: 'yangcheon', gu: '양천구', neighbors: ['gangseo', 'guro', 'yeongdeungpo', 'mapo'] },
  { slug: 'guro', gu: '구로구', neighbors: ['geumcheon', 'yeongdeungpo', 'yangcheon', 'gwanak'] },
  { slug: 'geumcheon', gu: '금천구', neighbors: ['guro', 'gwanak', 'dongjak', 'yeongdeungpo'] },
];

export const SEOUL_DISTRICT_BY_SLUG: Record<string, SeoulDistrictRoute> = Object.fromEntries(
  SEOUL_DISTRICT_ROUTES.map((r) => [r.slug, r]),
);
