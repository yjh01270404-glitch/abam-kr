export type DistrictProfile = 'business' | 'residential' | 'nightlife';

export interface SeoulDistrictRoute {
  slug: string;
  gu: string;
  neighbors: string[];
  heroImage: string;
  profile: DistrictProfile;
}

/**
 * 서울 25개 자치구 루트 URL 매핑 (/gangnam 은 전용 정적 페이지로 별도 유지)
 * 각 구마다 고유 대표 이미지(heroImage)와 지역 수요 특성(profile)을 부여해 중복을 방지합니다.
 */
export const SEOUL_DISTRICT_ROUTES: SeoulDistrictRoute[] = [
  { slug: 'seocho', gu: '서초구', neighbors: ['gangnam', 'songpa', 'dongjak', 'yongsan'], heroImage: '/images/abam-lounge-portrait-v2-wide.jpg', profile: 'business' },
  { slug: 'songpa', gu: '송파구', neighbors: ['gangnam', 'seocho', 'gangdong', 'gwangjin'], heroImage: '/images/abam_penthouse_night.jpg', profile: 'residential' },
  { slug: 'gangdong', gu: '강동구', neighbors: ['songpa', 'gwangjin', 'jungnang', 'gangnam'], heroImage: '/images/aroma.jpg', profile: 'residential' },
  { slug: 'mapo', gu: '마포구', neighbors: ['yeongdeungpo', 'seodaemun', 'yongsan', 'eunpyeong'], heroImage: '/images/abam-concierge-wide.jpg', profile: 'nightlife' },
  { slug: 'yongsan', gu: '용산구', neighbors: ['gangnam', 'seocho', 'mapo', 'junggu'], heroImage: '/images/seoul-night.jpg', profile: 'nightlife' },
  { slug: 'yeongdeungpo', gu: '영등포구', neighbors: ['mapo', 'dongjak', 'guro', 'yangcheon'], heroImage: '/images/hero.jpg', profile: 'business' },
  { slug: 'seongdong', gu: '성동구', neighbors: ['gangnam', 'gwangjin', 'dongdaemun', 'junggu'], heroImage: '/images/flower_spa.jpg', profile: 'nightlife' },
  { slug: 'gwangjin', gu: '광진구', neighbors: ['seongdong', 'songpa', 'gangdong', 'jungnang'], heroImage: '/images/swedish.jpg', profile: 'nightlife' },
  { slug: 'dongjak', gu: '동작구', neighbors: ['seocho', 'gwanak', 'yeongdeungpo', 'yongsan'], heroImage: '/images/thai.jpg', profile: 'residential' },
  { slug: 'gwanak', gu: '관악구', neighbors: ['dongjak', 'seocho', 'guro', 'geumcheon'], heroImage: '/images/t_annie.jpg', profile: 'nightlife' },
  { slug: 'seodaemun', gu: '서대문구', neighbors: ['mapo', 'eunpyeong', 'jongno', 'junggu'], heroImage: '/images/t_boreum.jpg', profile: 'nightlife' },
  { slug: 'eunpyeong', gu: '은평구', neighbors: ['seodaemun', 'mapo', 'jongno', 'seongbuk'], heroImage: '/images/t_gabin.jpg', profile: 'residential' },
  { slug: 'jongno', gu: '종로구', neighbors: ['junggu', 'seodaemun', 'seongbuk', 'dongdaemun'], heroImage: '/images/t_haein.jpg', profile: 'business' },
  { slug: 'junggu', gu: '중구', neighbors: ['jongno', 'yongsan', 'seongdong', 'dongdaemun'], heroImage: '/images/t_jina.jpg', profile: 'business' },
  { slug: 'dongdaemun', gu: '동대문구', neighbors: ['seongdong', 'jungnang', 'seongbuk', 'jongno'], heroImage: '/images/t_jiyu.jpg', profile: 'nightlife' },
  { slug: 'seongbuk', gu: '성북구', neighbors: ['gangbuk', 'dongdaemun', 'jongno', 'nowon'], heroImage: '/images/t_songi.jpg', profile: 'residential' },
  { slug: 'gangbuk', gu: '강북구', neighbors: ['seongbuk', 'dobong', 'nowon', 'eunpyeong'], heroImage: '/images/t_sueun.jpg', profile: 'nightlife' },
  { slug: 'dobong', gu: '도봉구', neighbors: ['nowon', 'gangbuk', 'seongbuk', 'jungnang'], heroImage: '/images/t_suji.jpg', profile: 'residential' },
  { slug: 'nowon', gu: '노원구', neighbors: ['dobong', 'jungnang', 'gangbuk', 'seongbuk'], heroImage: '/images/t_yerin.jpg', profile: 'residential' },
  { slug: 'jungnang', gu: '중랑구', neighbors: ['nowon', 'dongdaemun', 'gwangjin', 'gangdong'], heroImage: '/images/therapist_chaewon.jpg', profile: 'nightlife' },
  { slug: 'gangseo', gu: '강서구', neighbors: ['yangcheon', 'mapo', 'yeongdeungpo', 'guro'], heroImage: '/images/therapist_minseo.jpg', profile: 'residential' },
  { slug: 'yangcheon', gu: '양천구', neighbors: ['gangseo', 'guro', 'yeongdeungpo', 'mapo'], heroImage: '/images/therapist_yerin.jpg', profile: 'residential' },
  { slug: 'guro', gu: '구로구', neighbors: ['geumcheon', 'yeongdeungpo', 'yangcheon', 'gwanak'], heroImage: '/images/ace_jia.jpg', profile: 'business' },
  { slug: 'geumcheon', gu: '금천구', neighbors: ['guro', 'gwanak', 'dongjak', 'yeongdeungpo'], heroImage: '/images/ace_seoa.jpg', profile: 'business' },
];

export const SEOUL_DISTRICT_BY_SLUG: Record<string, SeoulDistrictRoute> = Object.fromEntries(
  SEOUL_DISTRICT_ROUTES.map((r) => [r.slug, r]),
);
