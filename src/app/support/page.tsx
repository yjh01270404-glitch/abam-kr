import type { Metadata } from 'next';
import Link from 'next/link';
import AbamBrandLogo from '../../components/AbamBrandLogo';
import AbamBottomBookingBar from '../../components/AbamBottomBookingBar';
import RegionLiveStatusBanner from '../../components/RegionLiveStatusBanner';

export const metadata: Metadata = {
  title: '고객센터 및 예약 안내 | 아밤 (Abam.kr) 프라이빗 1:1 방문 홈케어',
  description: '아밤(Abam.kr) 서울·경기·인천 전역 자택·호텔 1:1 방문 홈케어 고객센터 및 실시간 전화·문자 예약 안내 (매일 18:00~익일 05:00, 010-6607-2239).',
  alternates: { canonical: 'https://abam.kr/support' },
};

export default function SupportPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#080c16', color: '#f8fafc', fontFamily: '-apple-system, BlinkMacSystemFont, "Pretendard", sans-serif' }}>
      <header style={{ background: 'rgba(8,12,22,0.96)', backdropFilter: 'blur(16px)', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="abam-sub-header-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <AbamBrandLogo size="header" />
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Link href="/guide" style={{ fontSize: '13px', color: '#cbd5e1', textDecoration: 'none', padding: '6px 11px', background: '#141c2e', borderRadius: '8px', border: '1px solid #28354d' }}>이용가이드</Link>
            <Link href="/" style={{ fontSize: '13px', fontWeight: 900, color: '#080c16', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', padding: '6px 12px', borderRadius: '8px', textDecoration: 'none' }}>
              ← 메인홈
            </Link>
          </div>
        </div>
      </header>

      <RegionLiveStatusBanner hubName="아밤 공식 고객센터" />

      <main className="abam-sub-container">
        <div style={{ background: 'linear-gradient(180deg, #0f1626 0%, #0b101d 100%)', border: '1px solid #1e293b', borderRadius: '18px', padding: '28px 24px', marginBottom: '28px' }}>
          <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '999px', background: 'rgba(238,193,75,0.14)', border: '1px solid rgba(238,193,75,0.38)', color: '#fde047', fontSize: '12px', fontWeight: 800, marginBottom: '12px' }}>
            CONCIERGE SUPPORT DESK
          </span>
          <h1 style={{ fontSize: 'clamp(23px, 2.6vw, 31px)', fontWeight: 900, margin: '0 0 10px', color: '#ffffff' }}>
            아밤 (Abam.kr) 고객센터 및 실시간 예약 상담
          </h1>
          <p style={{ color: '#cbd5e1', fontSize: '14.5px', lineHeight: 1.7, margin: 0, maxWidth: '820px', wordBreak: 'keep-all' }}>
            서울 25개 자치구 및 경기·인천 전역 자택·오피스텔·호텔 1:1 방문 홈케어 코스 문의, 예상 도착 시간(ETA) 확인, 불편 사항 접수를 신속하고 정중하게 안내해 드립니다.
          </p>
        </div>

        {/* PC 2열 대칭 카드 / 모바일 1열 */}
        <div className="abam-sub-grid-2col" style={{ marginBottom: '28px' }}>
          <button
            type="button"
            data-abam-open-modal="true"
            style={{
              background: 'linear-gradient(180deg, #131e36 0%, #0d1426 100%)',
              color: '#ffffff',
              border: '1.5px solid #eec14b',
              borderRadius: '16px',
              padding: '28px 24px',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px',
              boxShadow: '0 12px 32px rgba(238,193,75,0.14)',
            }}
          >
            <div>
              <div style={{ fontSize: '12.5px', color: '#fde047', fontWeight: 800, marginBottom: '6px' }}>💬 무음 문자(SMS) 30초 간편 접수 (권장)</div>
              <div style={{ fontSize: '23px', fontWeight: 900, marginBottom: '6px', color: '#ffffff' }}>간편 예약 양식 열기 →</div>
              <div style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.6 }}>
                방문 주소·희망 코스·결제 수단만 선택하시면 휴대폰 문자창에 자동 입력되어 통화 없이 즉시 배차됩니다.
              </div>
            </div>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '44px', padding: '0 18px', borderRadius: '10px', background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)', color: '#080c16', fontWeight: 900, fontSize: '14px', alignSelf: 'flex-start' }}>
              양식 작성 후 문자로 전송하기
            </span>
          </button>

          <a
            href="tel:010-6607-2239"
            style={{
              textDecoration: 'none',
              background: '#0f1626',
              color: '#ffffff',
              border: '1.5px solid rgba(52,211,153,0.45)',
              borderRadius: '16px',
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px',
            }}
          >
            <div>
              <div style={{ fontSize: '12.5px', color: '#34d399', fontWeight: 800, marginBottom: '6px' }}>📞 직통 유선 예약 · 상담 센터</div>
              <div style={{ fontSize: '26px', fontWeight: 900, marginBottom: '6px', color: '#ffffff' }}>010-6607-2239</div>
              <div style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.6 }}>
                매일 저녁 18:00 ~ 익일 새벽 05:00 운영 (연중무휴)
              </div>
            </div>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: '44px', padding: '0 18px', borderRadius: '10px', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: '#ffffff', fontWeight: 900, fontSize: '14px', alignSelf: 'flex-start' }}>
              지금 바로 전화 연결하기
            </span>
          </a>
        </div>

        {/* 전원 20대 1:1 전담 & 연락처 저장 바 */}
        <div style={{ marginBottom: '24px', padding: '14px 18px', borderRadius: '14px', background: 'linear-gradient(90deg, rgba(238,193,75,0.12) 0%, rgba(15,23,42,0.95) 100%)', border: '1px solid rgba(238,193,75,0.38)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ fontSize: '13.5px', color: '#f8fafc', fontWeight: 700, wordBreak: 'keep-all' }}>
            <strong style={{ color: '#fde047', fontWeight: 900 }}>👑 전원 20대 전문 관리사 · 1:1 프라이빗 케어:</strong> 선입금 0원 · 100% 대면결제 정찰제 운영
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <a
              href="/vcard"
              style={{ height: '38px', padding: '0 13px', borderRadius: '9px', border: '1px solid #334155', background: '#131d31', color: '#e2e8f0', fontWeight: 800, fontSize: '12.5px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
            >
              📱 연락처 저장 (.vcf)
            </a>
          </div>
        </div>

        {/* 3대 안심 운영 원칙 (PC 3열 / 모바일 1열) */}
        <div className="abam-sub-courses-3col">
          <div style={{ background: '#0f1626', padding: '22px 20px', borderRadius: '14px', border: '1px solid #1e293b' }}>
            <div style={{ fontSize: '15.5px', fontWeight: 900, color: '#fde047', marginBottom: '8px' }}>🛡️ 100% 대면결제 원칙</div>
            <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.7, color: '#cbd5e1', wordBreak: 'keep-all' }}>
              선입금·예약금·보증금·출장비를 단 1원도 요구하지 않습니다. 관리사 도착 대면 후 현금·계좌이체·카드로 결제하세요.
            </p>
          </div>
          <div style={{ background: '#0f1626', padding: '22px 20px', borderRadius: '14px', border: '1px solid #1e293b' }}>
            <div style={{ fontSize: '15.5px', fontWeight: 900, color: '#34d399', marginBottom: '8px' }}>🏨 숙박업소 1층 로비 픽업 안내</div>
            <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.7, color: '#cbd5e1', wordBreak: 'keep-all' }}>
              호텔·모텔 포함 모든 숙박시설 이용 시 고객 프라이버시와 보안을 위해 1층 로비에서 운전기사와 대면결제 후 동행 입실합니다.
            </p>
          </div>
          <div style={{ background: '#0f1626', padding: '22px 20px', borderRadius: '14px', border: '1px solid #1e293b' }}>
            <div style={{ fontSize: '15.5px', fontWeight: 900, color: '#a5b4fc', marginBottom: '8px' }}>🔒 개인정보 서버 미저장 · 즉시 파기</div>
            <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.7, color: '#cbd5e1', wordBreak: 'keep-all' }}>
              웹사이트 양식 입력 내용은 서버에 저장되지 않으며, 케어 종료 즉시 모든 배차 연락 기록은 영구 파기됩니다.
            </p>
          </div>
        </div>
      </main>

      <AbamBottomBookingBar />
    </div>
  );
}
