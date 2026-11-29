'use client';

import React, { useEffect, useState } from 'react';
import AbamBookingGuideModal from './AbamBookingGuideModal';

interface Props {
  smsMessage?: string;
  regionHint?: string;
  phone?: string;
  smsLabel?: string;
  callLabel?: string;
}

export function openDirectAbamSms(
  initialCourse?: string,
  initialRegion?: string,
  initialAddr?: string,
  placeType?: 'home' | 'hotel',
  payType?: '현금' | '계좌이체' | '카드',
  startStep?: 'form' | 'confirm',
) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('abam-open-booking-modal', {
      detail: {
        course: initialCourse || '타이 60분 (8만)',
        region: initialRegion || undefined,
        addr: initialAddr || undefined,
        placeType,
        payType,
        startStep,
      },
    }),
  );
}

export default function AbamBottomBookingBar({
  regionHint,
  phone = '01066072239',
  smsLabel = '문자 간편예약',
  callLabel = '전화 즉시예약',
}: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | undefined>(undefined);
  const [selectedRegion, setSelectedRegion] = useState<string | undefined>(regionHint);
  const [selectedAddr, setSelectedAddr] = useState<string | undefined>(undefined);
  const [selectedPlaceType, setSelectedPlaceType] = useState<'home' | 'hotel' | undefined>(undefined);
  const [selectedPayType, setSelectedPayType] = useState<'현금' | '계좌이체' | '카드' | undefined>(undefined);
  const [selectedStartStep, setSelectedStartStep] = useState<'form' | 'confirm' | undefined>(undefined);
  const [toast, setToast] = useState<string | null>(null);
  const [isOpenNow, setIsOpenNow] = useState<boolean>(true);
  const [isLateNight, setIsLateNight] = useState<boolean>(false);

  const cleanPhone = phone.replace(/[^0-9]/g, '') || '01066072239';

  const defaultSmsMsg = isLateNight
    ? '안녕하세요, 심야 홈케어 예약 문의드립니다. 지금 바로 방문 가능한가요? 도착 예상시간과 가능한 코스 안내 부탁드립니다.'
    : '안녕하세요, 홈케어 예약 문의드립니다. 지금 바로 이용 가능한가요? 도착 예상시간 안내 부탁드립니다.';
  const isIOSUser = typeof navigator !== 'undefined' && (/iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  const smsDirectSep = isIOSUser ? '&body=' : '?body=';
  const directSmsUrl = `sms:${cleanPhone}${smsDirectSep}${encodeURIComponent(defaultSmsMsg)}`;

  useEffect(() => {
    const checkKst = () => {
      const now = new Date();
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const kst = new Date(utc + (9 * 3600000));
      const h = kst.getHours();
      setIsOpenNow(h >= 18 || h < 5);
      setIsLateNight(h >= 2 && h < 5);
    };
    checkKst();
    const timer = setInterval(checkKst, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleToast = (ev: Event) => {
      const msg = (ev as CustomEvent).detail || '문자창으로 이동합니다';
      setToast(msg);
      setTimeout(() => setToast(null), 3200);
    };

    const handleOpenModalEvent = (ev: Event) => {
      const detail = (ev as CustomEvent).detail;
      const isMobile = typeof window !== 'undefined' && (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
      if (isMobile) {
        const course = detail?.course || 'B코스 · 아로마 90분 (11만)';
        const region = detail?.region || regionHint || '서울·경기 전지역';
        const isApple = /iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        const sep = isApple ? '&body=' : '?body=';
        const msg = `안녕하세요, 홈케어 예약 문의드립니다.\n- 코스: ${course}\n- 지역: ${region}\n- 결제: 현장결제\n\n지금 바로 가능한가요? 도착 예상시간 안내 부탁드립니다.`;
        window.location.href = `sms:01066072239${sep}${encodeURIComponent(msg)}`;
        return;
      }
      setSelectedCourse(detail?.course || undefined);
      setSelectedRegion(detail?.region || regionHint || undefined);
      setSelectedAddr(detail?.addr || undefined);
      setSelectedPlaceType(detail?.placeType || undefined);
      setSelectedPayType(detail?.payType || undefined);
      setSelectedStartStep(detail?.startStep || undefined);
      setIsModalOpen(true);
    };

    const handleDocClick = (ev: MouseEvent) => {
      const target = (ev.target as HTMLElement)?.closest?.('[data-abam-course], [data-abam-open-modal]') as HTMLElement | null;
      if (!target) return;
      ev.preventDefault();
      const courseAttr = target.getAttribute('data-abam-course') || 'B코스 · 아로마 90분 (11만)';
      const regionAttr = target.getAttribute('data-abam-region') || regionHint || '서울·경기 전지역';

      const isMobile = typeof window !== 'undefined' && (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
      if (isMobile) {
        const isApple = /iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        const sep = isApple ? '&body=' : '?body=';
        const msg = `안녕하세요, 홈케어 예약 문의드립니다.\n- 코스: ${courseAttr}\n- 지역: ${regionAttr}\n- 결제: 현장결제\n\n지금 바로 가능한가요? 도착 예상시간 안내 부탁드립니다.`;
        window.location.href = `sms:01066072239${sep}${encodeURIComponent(msg)}`;
        return;
      }

      setSelectedCourse(courseAttr);
      setSelectedRegion(regionAttr);
      setSelectedAddr(undefined);
      setIsModalOpen(true);
    };

    window.addEventListener('abam-sms-toast', handleToast);
    window.addEventListener('abam-open-booking-modal', handleOpenModalEvent);
    document.addEventListener('click', handleDocClick);
    return () => {
      window.removeEventListener('abam-sms-toast', handleToast);
      window.removeEventListener('abam-open-booking-modal', handleOpenModalEvent);
      document.removeEventListener('click', handleDocClick);
    };
  }, []);

  return (
    <>
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: '76px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#1e293b',
            color: '#ffffff',
            border: '1px solid #475569',
            padding: '9px 16px',
            borderRadius: '8px',
            fontSize: '12.5px',
            fontWeight: 700,
            zIndex: 100001,
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 16px rgba(0,0,0,0.6)',
          }}
        >
          {toast}
        </div>
      )}

      <aside
        aria-label="하단 예약 바"
        className="abam-fixed-bottom-bar"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          width: '100%',
          backgroundColor: '#0a0e1a',
          borderTop: '1px solid #1e293b',
          padding: '8px 14px calc(8px + env(safe-area-inset-bottom, 0px))',
          zIndex: 99999,
        }}
      >
        {/* 실시간 배차/영업 상태 안내 (1줄 초슬림 컴팩트) */}
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto 5px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 4px',
            fontSize: '11px',
            fontWeight: 800,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#34d399', whiteSpace: 'nowrap' }}>
            <span
              style={{
                display: 'inline-block',
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#10b981',
                boxShadow: '0 0 8px #10b981',
                flexShrink: 0,
              }}
            />
            {isLateNight ? '⚡ [심야 긴급배차] 05시까지 접수' : isOpenNow ? '🟢 [실시간 즉시이용] 25~35분 도착' : '🌙 영업시간 18:00~05:00'}
          </span>
          <span style={{ color: '#eec14b', fontSize: '10.5px', fontWeight: 800, whiteSpace: 'nowrap' }}>
            💳 카드결제 가능 · 선입금 0원
          </span>
        </div>

        {/* 고정 하단바 상·하 2줄 직통 원터치 정렬 (모달 입력 장벽 제거) */}
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            width: '100%',
          }}
        >
          {/* 1줄 (상단): 문자 1초 즉시전송 (네이티브 SMS 앱 다이렉트 호출) */}
          <a
            href={directSmsUrl}
            onClick={() => {
              try {
                if (typeof window !== 'undefined' && window.fetch) {
                  window.fetch('/api/audit-log', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    keepalive: true,
                    body: JSON.stringify({ source: 'abam.kr', method: 'sms_direct_bottom_bar', summary: `하단바 문자즉시전송 (${regionHint || '홈'})` }),
                  }).catch(() => {});
                }
              } catch {}
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              height: '42px',
              width: '100%',
              background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)',
              boxShadow: '0 3px 10px rgba(238, 193, 75, 0.35)',
              color: '#080C16',
              borderRadius: '8px',
              fontWeight: 900,
              fontSize: '14.5px',
              letterSpacing: '-0.3px',
              textDecoration: 'none',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ fontSize: '16px' }}>💬</span>
            <span>문자 1초 간편예약 (010-6607-2239)</span>
          </a>

          {/* 2줄 (하단): 직통 전화 연결 */}
          <a
            href={`tel:${cleanPhone}`}
            onClick={() => {
              try {
                if (typeof window !== 'undefined' && window.fetch) {
                  window.fetch('/api/audit-log', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    keepalive: true,
                    body: JSON.stringify({ source: 'abam.kr', method: 'tel_bottom_bar', summary: `하단바 전화클릭 (${regionHint || '홈'})` }),
                  }).catch(() => {});
                }
              } catch {}
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              height: '42px',
              width: '100%',
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              border: '1px solid #34D399',
              color: '#ffffff',
              boxShadow: '0 3px 10px rgba(16, 185, 129, 0.35)',
              borderRadius: '8px',
              fontWeight: 900,
              fontSize: '14.5px',
              letterSpacing: '-0.3px',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ fontSize: '16px' }}>📞</span>
            <span>24시 직통 전화연결 (010-6607-2239)</span>
          </a>
        </div>
      </aside>

      {/* PC 전용 우측 하단 플로팅 예약 독 (>= 768px 노출, 모바일 숨김) */}
      <aside
        aria-label="PC 빠른 예약 바"
        className="abam-pc-floating-dock"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            paddingRight: '6px',
            borderRight: '1px solid rgba(238, 193, 75, 0.22)',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: isOpenNow ? '#10b981' : '#f59e0b',
              boxShadow: isOpenNow ? '0 0 10px #10b981' : '0 0 8px #f59e0b',
              flexShrink: 0,
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
            <span style={{ fontSize: '11.5px', fontWeight: 900, color: isOpenNow ? '#34d399' : '#fbbf24', whiteSpace: 'nowrap' }}>
              {isOpenNow ? '실시간 즉시 배차 대기중' : '영업시간: 매일 18:00~05:00'}
            </span>
            <span style={{ fontSize: '10.5px', fontWeight: 700, color: '#cbd5e1', whiteSpace: 'nowrap' }}>
              선입금 0원 · 100% 대면결제
            </span>
          </div>
        </div>

        <button
          type="button"
          data-abam-course={selectedCourse || '타이 60분 (8만)'}
          data-abam-region={selectedRegion || regionHint || '서울·경기 전지역'}
          onClick={() => {
            const isApple = typeof navigator !== 'undefined' && (/iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
            const sep = isApple ? '&body=' : '?body=';
            const courseText = selectedCourse || '타이 60분 (8만)';
            const regionText = selectedRegion || regionHint || '서울·경기 전지역';
            const msg = `안녕하세요, 홈케어 예약 문의드립니다.\n- 코스: ${courseText}\n- 지역: ${regionText}\n- 결제: 현장결제\n\n지금 바로 가능한가요? 도착 예상시간 안내 부탁드립니다.`;
            window.location.href = `sms:01066072239${sep}${encodeURIComponent(msg)}`;
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5px',
            height: '42px',
            padding: '0 16px',
            background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)',
            color: '#080C16',
            borderRadius: '10px',
            border: 'none',
            fontWeight: 900,
            fontSize: '13.5px',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 14px rgba(238, 193, 75, 0.35)',
          }}
        >
          <span>💬</span>
          <span>1-Tap 문자예약</span>
        </button>

        <a
          href={`tel:${cleanPhone}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5px',
            height: '42px',
            padding: '0 16px',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            border: '1px solid #34d399',
            color: '#ffffff',
            borderRadius: '10px',
            fontWeight: 900,
            fontSize: '13.5px',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 14px rgba(16, 185, 129, 0.3)',
          }}
        >
          <span>📞</span>
          <span>010-6607-2239</span>
        </a>
      </aside>

      <AbamBookingGuideModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialCourse={selectedCourse}
        regionHint={selectedRegion || regionHint}
        initialAddr={selectedAddr}
        initialPlaceType={selectedPlaceType}
        initialPayType={selectedPayType}
        startStep={selectedStartStep}
      />
    </>
  );
}
