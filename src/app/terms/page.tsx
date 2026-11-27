import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import AbamBrandLogo from '../../components/AbamBrandLogo';
import AbamBottomBookingBar from '../../components/AbamBottomBookingBar';
import RegionLiveStatusBanner from '../../components/RegionLiveStatusBanner';

export const metadata: Metadata = {
  title: '서비스 이용약관',
  description: '아밤(Abam.kr) 프라이빗 1:1 방문 홈케어 서비스 이용약관 및 100% 대면결제 운영 원칙 안내.',
  alternates: { canonical: 'https://abam.kr/terms' },
};

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#080c16', color: '#e2e8f0', fontFamily: '-apple-system, BlinkMacSystemFont, "Pretendard", sans-serif' }}>
      <header style={{ borderBottom: '1px solid #1e293b', background: 'rgba(8, 12, 22, 0.96)', backdropFilter: 'blur(14px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="abam-sub-header-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <AbamBrandLogo size="header" />
          <Link href="/" style={{ fontSize: '13px', fontWeight: 900, color: '#080c16', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', padding: '6px 12px', borderRadius: '8px', textDecoration: 'none' }}>
            ← 메인홈으로 돌아가기
          </Link>
        </div>
      </header>

      <RegionLiveStatusBanner hubName="아밤 공식 이용약관" />

      <main className="abam-sub-container">
        <div className="abam-sub-editorial-grid">
          <div style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '18px', padding: '28px 24px', lineHeight: 1.8 }}>
            <h1 style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', fontWeight: 900, color: '#ffffff', margin: '0 0 20px', borderBottom: '1px solid rgba(238, 193, 75, 0.3)', paddingBottom: '14px' }}>
              아밤 (Abam.kr) 서비스 이용약관
            </h1>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>제1조 (목적)</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                본 약관은 아밤(abam.kr, 이하 &ldquo;서비스&rdquo;)이 제공하는 서울·경기·인천 1:1 방문 홈케어(A코스 타이 · B코스 아로마 · C코스 스페셜 건식타이+힐링아로마) 예약 안내 및 서비스 이용에 관한 제반 사항을 규정함을 목적으로 합니다.
              </p>
            </section>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>제2조 (100% 대면결제 원칙)</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                1. 본 서비스는 선입금·예약금, 보증금, 출장비 등 어떠한 명목의 선입금도 일절 요구하지 않습니다.<br />
                2. 모든 결제는 관리사 및 운전기사가 고객님의 방문 장소(자택 문 앞 또는 호텔·모텔 1층 로비)에 도착 시 대면으로(현금, 계좌이체, 카드) 안전하게 진행됩니다.
              </p>
            </section>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>제3조 (운영시간 및 예약 변경·취소)</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                1. 공식 영업 및 예약 시간은 매일 18:00부터 익일 새벽 05:00까지입니다.<br />
                2. 배차 출발 전 예약 변경 및 취소는 고객센터(010-6607-2239) 전화 또는 문자를 통해 위약금 없이 가능하며, 원활한 배차를 위해 최소 30분 전 연락을 권장합니다.
              </p>
            </section>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>제4조 (건전 힐링 케어 준수)</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                아밤(Abam.kr)은 관련 법규를 준수하는 건전 수기 테라피 전용 플랫폼으로 운영되며, 비매너·만취·불법적 요구 시 관리사 보호를 위해 서비스 제공이 즉시 중단될 수 있습니다.
              </p>
            </section>

            <div style={{ marginTop: '28px', paddingTop: '16px', borderTop: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '13px', color: '#94a3b8' }}>
              <span>고객안심 예약센터: 010-6607-2239 (매일 18:00 ~ 익일 05:00)</span>
              <Link href="/privacy" style={{ color: '#eec14b', textDecoration: 'none', fontWeight: 800 }}>개인정보 처리방침 보기 →</Link>
            </div>
          </div>

          <aside className="abam-sub-sticky-side" style={{ background: '#0f1626', border: '1px solid rgba(238,193,75,0.35)', borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#34d399', marginBottom: '6px' }}>🛡️ 공식 운영 요약</div>
            <div style={{ fontSize: '17px', fontWeight: 900, color: '#ffffff', marginBottom: '10px' }}>아밤 안심 케어 기준</div>
            <ul style={{ margin: '0 0 16px', paddingLeft: '18px', fontSize: '13px', color: '#cbd5e1', lineHeight: 1.7 }}>
              <li>예약금·선입금 0원 (100% 대면결제)</li>
              <li>매일 18:00 오픈 ~ 05:00 마감</li>
              <li>서울·경기·인천 25~35분 방문</li>
              <li>호텔·모텔 1층 로비 픽업</li>
            </ul>
            <button
              type="button"
              data-abam-open-modal="true"
              style={{ width: '100%', height: '44px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', color: '#080c16', fontWeight: 900, fontSize: '13.5px', cursor: 'pointer', marginBottom: '8px' }}
            >
              💬 문자 간편예약 열기
            </button>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
              <a
                href="/vcard"
                style={{ height: '36px', borderRadius: '8px', border: '1px solid #334155', background: '#131d31', color: '#e2e8f0', fontWeight: 800, fontSize: '11.5px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                📱 연락처 1초 저장
              </a>
            </div>
          </aside>
        </div>
      </main>

      <AbamBottomBookingBar />
    </div>
  );
}
