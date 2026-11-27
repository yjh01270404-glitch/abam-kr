import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import AbamBrandLogo from '../../components/AbamBrandLogo';
import AbamBottomBookingBar from '../../components/AbamBottomBookingBar';
import RegionLiveStatusBanner from '../../components/RegionLiveStatusBanner';

export const metadata: Metadata = {
  title: '개인정보 처리방침',
  description: '아밤(Abam.kr) 프라이빗 1:1 방문 홈케어 고객 개인정보 보호 및 케어 종료 즉시 파기 원칙 안내.',
  alternates: { canonical: 'https://abam.kr/privacy' },
};

export default function PrivacyPage() {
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

      <RegionLiveStatusBanner hubName="아밤 개인정보 보호 원칙" />

      <main className="abam-sub-container">
        <div className="abam-sub-editorial-grid">
          <div style={{ background: '#0f1626', border: '1px solid #1e293b', borderRadius: '18px', padding: '28px 24px', lineHeight: 1.8 }}>
            <h1 style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', fontWeight: 900, color: '#ffffff', margin: '0 0 20px', borderBottom: '1px solid rgba(238, 193, 75, 0.3)', paddingBottom: '14px' }}>
              아밤 (Abam.kr) 개인정보 처리방침
            </h1>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>1. 최소한의 정보 확인 및 웹사이트 서버 미저장 원칙</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                아밤(Abam.kr)은 별도의 회원가입 절차 없이 전화 또는 문자(SMS)를 통해 방문 홈케어 예약을 접수하며, 웹사이트 간편 양식에 입력하시는 주소·호수·출입방법 정보는 서버 데이터베이스에 일체 저장되지 않고 고객님의 휴대폰 문자창에만 전달됩니다.
              </p>
            </section>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>2. 케어 완료 후 즉시 영구 파기 원칙</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                고객님의 프라이버시 보호를 최우선으로 하며, 1:1 방문 홈케어 서비스 제공이 완료된 이후 당일 배차 목적의 예약 문자 및 방문 위치 정보는 외부에 절대 유출되지 않고 즉시 안전하게 파기됩니다.
              </p>
            </section>

            <section style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16.5px', fontWeight: 800, color: '#eec14b', marginBottom: '8px' }}>3. 제3자 제공 금지 및 고객센터 안내</h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '14.5px', wordBreak: 'keep-all' }}>
                수집된 당일 배차 연락 정보는 고객님의 사전 동의 없이 제3자에게 제공하거나 마케팅 목적으로 활용하지 않습니다.<br />
                개인정보 보호 및 예약 관련 문의: <strong style={{ color: '#ffffff' }}>010-6607-2239</strong> (연중무휴 매일 18:00 ~ 익일 새벽 05:00 운영)
              </p>
            </section>

            <div style={{ marginTop: '28px', paddingTop: '16px', borderTop: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '13px', color: '#94a3b8' }}>
              <span>100% 무기명 프라이빗 안심 케어 원칙 준수</span>
              <Link href="/terms" style={{ color: '#eec14b', textDecoration: 'none', fontWeight: 800 }}>서비스 이용약관 보기 →</Link>
            </div>
          </div>

          <aside className="abam-sub-sticky-side" style={{ background: '#0f1626', border: '1px solid rgba(238,193,75,0.35)', borderRadius: '16px', padding: '20px' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#34d399', marginBottom: '6px' }}>🔒 프라이버시 보호 보장</div>
            <div style={{ fontSize: '17px', fontWeight: 900, color: '#ffffff', marginBottom: '10px' }}>서버 기록 ZERO 시스템</div>
            <ul style={{ margin: '0 0 16px', paddingLeft: '18px', fontSize: '13px', color: '#cbd5e1', lineHeight: 1.7 }}>
              <li>회원가입·로그인 절차 없음</li>
              <li>웹사이트 DB 주소 저장 없음</li>
              <li>케어 종료 즉시 배차 기록 파기</li>
              <li>100% 대면결제</li>
            </ul>
            <button
              type="button"
              data-abam-open-modal="true"
              style={{ width: '100%', height: '44px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', color: '#080c16', fontWeight: 900, fontSize: '13.5px', cursor: 'pointer', marginBottom: '8px' }}
            >
              💬 안심 문자 예약 열기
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
