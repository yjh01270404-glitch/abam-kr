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

  useEffect(() => {
    const checkKst = () => {
      const now = new Date();
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const kst = new Date(utc + (9 * 3600000));
      const h = kst.getHours();
      setIsOpenNow(h >= 18 || h < 4);
      setIsLateNight(h >= 2 && h < 4);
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
      const courseAttr = target.getAttribute('data-abam-course');
      const regionAttr = target.getAttribute('data-abam-region');
      setSelectedCourse(courseAttr || undefined);
      setSelectedRegion(regionAttr || regionHint || undefined);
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
        {/* 상하 분리형 실시간 영업/배차 상태 안내 (모바일 2줄 깔끔 배치) */}
        <div
          style={{
            maxWidth: '680px',
            margin: '0 auto 6px',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            padding: '0 2px',
            fontSize: '12px',
            fontWeight: 800,
          }}
        >
          {/* 상단 1행: 실시간 배차/접수 상태 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minHeight: '18px' }}>
            {isLateNight ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#34d399', fontWeight: 900, fontSize: '12px', whiteSpace: 'nowrap' }}>
                <span
                  style={{
                    display: 'inline-block',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    boxShadow: '0 0 10px #10b981',
                    flexShrink: 0,
                  }}
                />
                ⚡ [심야 긴급배차] 새벽 04:00까지 예약 접수
              </span>
            ) : isOpenNow ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#34d399', fontWeight: 900, fontSize: '12px', whiteSpace: 'nowrap' }}>
                <span
                  style={{
                    display: 'inline-block',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    boxShadow: '0 0 10px #10b981',
                    flexShrink: 0,
                  }}
                />
                🟢 [실시간 즉시 이용 가능] 배차 대기중
              </span>
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#fbbf24', fontWeight: 900, fontSize: '12px', whiteSpace: 'nowrap' }}>
                <span
                  style={{
                    display: 'inline-block',
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    backgroundColor: '#f59e0b',
                    boxShadow: '0 0 8px #f59e0b',
                    flexShrink: 0,
                  }}
                />
                🌙 영업시간 안내 (매일 저녁 18:00 ~ 새벽 04:00)
              </span>
            )}
          </div>

          {/* 하단 2행: 영업 시간 / 도착 보장 안내 */}
          <div style={{ display: 'flex', alignItems: 'center', paddingLeft: '13px', minHeight: '16px' }}>
            <span style={{ color: '#eec14b', fontSize: '11px', fontWeight: 700, whiteSpace: 'nowrap' }}>
              {isLateNight
                ? '🚨 지금 예약 시 20~25분 내 도착 · 🤫 100% 무음 문자접수'
                : isOpenNow
                ? '⚡ 선입금 0원 · 100% 대면결제 · 30분 도착 보장'
                : '전원 20대 관리사 · 선입금 0원 · 100% 대면결제'}
            </span>
          </div>
        </div>

        <div
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              height: '48px',
              background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)',
              boxShadow: '0 2px 12px rgba(238, 193, 75, 0.4)',
              color: '#0f172a',
              borderRadius: '10px',
              fontWeight: 900,
              fontSize: '15px',
              letterSpacing: '-0.3px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <span>💬</span>
            <span>{isLateNight ? '문자 빠른예약' : smsLabel}</span>
          </button>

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
              height: '48px',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              border: '1px solid #34d399',
              color: '#ffffff',
              boxShadow: '0 2px 12px rgba(16, 185, 129, 0.4)',
              borderRadius: '10px',
              fontWeight: 900,
              fontSize: '15px',
              letterSpacing: '-0.3px',
              textDecoration: 'none',
            }}
          >
            <span>📞</span>
            <span>{isLateNight ? '지금 즉시 통화' : callLabel}</span>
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
              {isOpenNow ? '실시간 즉시 배차 대기중' : '영업시간: 매일 18:00~04:00'}
            </span>
            <span style={{ fontSize: '10.5px', fontWeight: 700, color: '#cbd5e1', whiteSpace: 'nowrap' }}>
              선입금 0원 · 100% 대면결제
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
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
          <span>문자 간편예약</span>
        </button>

        <a
          href={`tel:${cleanPhone}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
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
