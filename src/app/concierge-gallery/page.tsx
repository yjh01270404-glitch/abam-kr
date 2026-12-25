import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Abam Concierge Assets',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function ConciergeGalleryPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#080c16', padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center' }}>
      <img
        src="/images/abam_suite_lounge_1200x1200.jpg"
        alt="아름다운밤 홈타이 스위트 라운지 정방형"
        width={1200}
        height={1200}
        style={{ maxWidth: '600px', width: '100%', height: 'auto' }}
      />
      <img
        src="/images/abam_suite_lounge_1200x628.jpg"
        alt="아름다운밤 홈타이 스위트 라운지 와이드"
        width={1200}
        height={628}
        style={{ maxWidth: '600px', width: '100%', height: 'auto' }}
      />
    </main>
  );
}
