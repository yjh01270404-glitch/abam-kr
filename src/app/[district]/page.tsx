import { notFound, permanentRedirect } from 'next/navigation';
import { DISTRICTS } from '../../lib/region-data';
import {
  SEOUL_DISTRICT_ROUTES,
  SEOUL_DISTRICT_BY_SLUG,
} from '../../lib/seoul-district-routes';

export const dynamic = 'force-static';
export const dynamicParams = false;

type Props = { params: Promise<{ district: string }> };

export function generateStaticParams() {
  return SEOUL_DISTRICT_ROUTES.map((r) => ({ district: r.slug }));
}

export default async function DistrictRedirectPage({ params }: Props) {
  const { district: slug } = await params;
  const route = SEOUL_DISTRICT_BY_SLUG[slug];
  if (!route) notFound();
  const info = DISTRICTS.find((d) => d.gu === route.gu && !d.city);
  if (!info) notFound();

  permanentRedirect(`/seo/${encodeURIComponent(`${info.short}출장마사지`)}`);
}
