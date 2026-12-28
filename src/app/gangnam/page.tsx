import { permanentRedirect } from 'next/navigation';

export const dynamic = 'force-static';

export default function GangnamRedirectPage() {
  permanentRedirect(`/seo/${encodeURIComponent('강남출장마사지')}`);
}
