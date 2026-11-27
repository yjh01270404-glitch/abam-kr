import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import AbamBrandLogo from '../../components/AbamBrandLogo';
import AbamBottomBookingBar from '../../components/AbamBottomBookingBar';
import RegionLiveStatusBanner from '../../components/RegionLiveStatusBanner';

export const metadata: Metadata = {
  title: '예약 취소 및 환불 정책 | 아밤 (Abam.kr)',
  description: '아밤(Abam.kr) 100% 대면결제 운영에 따른 예약 변경·취소 및 환불 기준 안내.',
  alternates: { canonical: 'https://abam.kr/refund' },
};

export default function RefundPage() {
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

      <RegionLiveStatusBanner hubName="아밤 취소·환불 정책" />

      <main className="abam-sub-container">
        <div className="abam-sub-editorial-grid">
          <div style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '18px', padding: '28px 24px', lineHeight: 1.8 }}>
            <h1 style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', fontWeight: 900, color: '#ffffff', margin: '0 0 20px', borderBottom: '1px solid rgba(238, 193, 75, 0.3)', paddingBottom: '14px' }}>
              예약 변경·취소 및 환불 정책
            </h1>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>1. 선입금·예약금 0원 (선입금 없음 원칙)</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                아밤(Abam.kr)은 100% 대면결제로 운영되므로 예약 접수 단계에서 어떠한 금전적 결제나 취소 위약금도 발생하지 않습니다.
              </p>
            </section>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>2. 출발 전 예약 시간 변경 및 취소 안내</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                배차 출발 전 일정 변경 또는 취소가 필요하신 경우 고객안심 예약센터(010-6607-2239) 문자 또는 전화를 통해 위약금 없이 즉시 처리해 드립니다. 원활한 배차 관리를 위해 최소 30분 전 연락을 권장합니다.
              </p>
            </section>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>3. 대면결제 후 코스 변경 및 환불 기준</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                대면결제 직후 관리 시작 전 고객 사정으로 인한 취소 시 전액 환불 처리되며, 코스 시간 단축·연장 요청 시 공식 정찰제 차액 기준으로 투명하게 정산해 드립니다.
              </p>
            </section>

            <div style={{ marginTop: '28px', paddingTop: '16px', borderTop: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '13px', color: '#94a3b8' }}>
              <span>고객안심 예약센터: 010-6607-2239 (매일 18:00 ~ 익일 05:00)</span>
              <div style={{ display: 'flex', gap: '14px' }}>
                <Link href="/terms" style={{ color: '#eec14b', textDecoration: 'none', fontWeight: 800 }}>이용약관 →</Link>
                <Link href="/privacy" style={{ color: '#eec14b', textDecoration: 'none', fontWeight: 800 }}>개인정보 처리방침 →</Link>
              </div>
            </div>
          </div>

          <aside className="abam-sub-sticky-side" style={{ background: '#0f1626', border: '1px solid rgba(238,193,75,0.35)', borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#34d399', marginBottom: '6px' }}>🛡️ 100% 대면결제 안심 정책</div>
            <div style={{ fontSize: '17px', fontWeight: 900, color: '#ffffff', marginBottom: '10px' }}>선입금 사기 원천 차단</div>
            <ul style={{ margin: '0 0 16px', paddingLeft: '18px', fontSize: '13px', color: '#cbd5e1', lineHeight: 1.7 }}>
              <li>선입금·예약금·출장비 0원</li>
              <li>관리사 도착 후 대면결제</li>
              <li>정찰제 외 추가 비용 0원</li>
              <li>매일 18:00 오픈 ~ 05:00 마감</li>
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
