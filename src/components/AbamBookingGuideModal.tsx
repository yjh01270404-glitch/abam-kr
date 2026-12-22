'use client';

import React, { useEffect, useRef, useState } from 'react';
import { fireAbamConversion } from '../lib/ads-config';
import AbamCourseDropdown from './AbamCourseDropdown';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  smsMessage?: string;
  defaultAction?: 'sms' | 'tel' | null;
  initialCourse?: string;
  regionHint?: string;
  initialAddr?: string;
  initialPlaceType?: 'home' | 'hotel';
  initialPayType?: '현금' | '계좌이체' | '카드';
  startStep?: 'ask_address' | 'form' | 'confirm';
}

const COURSE_MAP: Record<string, string> = {
  'A코스 60분 (8만)': 'A코스 · 타이 60분 (8만)',
  'A코스 90분 (10만)': 'A코스 · 타이 90분 (10만)',
  'A코스 120분 (12만)': 'A코스 · 타이 120분 (12만)',
  'B코스 60분 (9만)': 'B코스 · 아로마 60분 (9만)',
  'B코스 90분 (11만)': 'B코스 · 아로마 90분 (11만)',
  'B코스 120분 (14만)': 'B코스 · 아로마 120분 (14만)',
  'C코스 90분 (12만)': 'C코스 · 스페셜 90분 (12만)',
  'C코스 120분 (16만)': 'C코스 · 스페셜 120분 (16만)',
  '타이 60분 (8만)': 'A코스 · 타이 60분 (8만)',
  '타이 90분 (10만)': 'A코스 · 타이 90분 (10만)',
  '타이 120분 (12만)': 'A코스 · 타이 120분 (12만)',
  '아로마 60분 (9만)': 'B코스 · 아로마 60분 (9만)',
  '아로마 90분 (11만)': 'B코스 · 아로마 90분 (11만)',
  '아로마 120분 (14만)': 'B코스 · 아로마 120분 (14만)',
  '스페셜 90분 (12만)': 'C코스 · 스페셜 90분 (12만)',
  '스페셜 120분 (16만)': 'C코스 · 스페셜 120분 (16만)',
  '타이 60분 (80,000원)': 'A코스 · 타이 60분 (8만)',
  '타이 90분 (100,000원)': 'A코스 · 타이 90분 (10만)',
  '타이 120분 (120,000원)': 'A코스 · 타이 120분 (12만)',
  '아로마 60분 (90,000원)': 'B코스 · 아로마 60분 (9만)',
  '아로마 90분 (110,000원)': 'B코스 · 아로마 90분 (11만)',
  '아로마 120분 (140,000원)': 'B코스 · 아로마 120분 (14만)',
  '스페셜 90분 (120,000원)': 'C코스 · 스페셜 90분 (12만)',
  '스페셜 120분 (160,000원)': 'C코스 · 스페셜 120분 (16만)',
};

type ServiceZone = '서울' | '경기' | '인천' | 'other';

const OUT_OF_AREA_REGEX =
  /부산|해운대|서면|광안리|대구|동성로|수성구|대전|둔산|유성|광주|상무지구|울산|삼산|세종|제주|서귀포|천안|아산|청주|충주|전주|군산|익산|여수|순천|목포|포항|경주|구미|안동|김천|창원|마산|진해|김해|양산|거제|진주|춘천|원주|강릉|속초|동해|당진|서산|논산|보령|충남|충북|전남|전북|경남|경북|강원/i;

// 수도권 주소인데 지방 지명이 부분 일치해 오차단되는 경우 방지 (경기 광주·분당 구미동·서울아산병원·세종대로·부평 삼산동 등)
const IN_AREA_OVERRIDE_REGEX =
  /서울|인천|경기\s*(도\s*)?광주|광주시\s*(오포|초월|곤지암|퇴촌|도척|남종|경안|송정|탄벌|역동|태전|쌍령)|오포|곤지암|퇴촌|분당|구미동|아산병원|세종대로|세종로|세종문화회관|부평|삼산동/;

function isOutsideCapital(s: string): boolean {
  return OUT_OF_AREA_REGEX.test(s) && !IN_AREA_OVERRIDE_REGEX.test(s);
}

function inferZone(hint?: string, addr?: string): ServiceZone {
  const s = `${hint || ''} ${addr || ''}`;
  if (isOutsideCapital(s)) return 'other';
  if (/인천|송도|청라|부평|구월|주안|연수|미추홀|계양|영종/.test(s)) return '인천';
  if (/경기|수원|분당|판교|성남|용인|일산|고양|부천|안양|평촌|범계|동탄|화성|평택|고덕|송탄|김포|파주|운정|하남|미사|구리|남양주|다산|별내|의정부|광명|시흥|군포|산본|의왕|안산|오산|이천|광주시|오포|곤지암|퇴촌/.test(s)) {
    return '경기';
  }
  return '서울';
}

export default function AbamBookingGuideModal({
  isOpen,
  onClose,
  initialCourse,
  regionHint,
  initialAddr,
  initialPlaceType,
  initialPayType,
  startStep,
}: Props) {
  const [step, setStep] = useState<'form' | 'confirm'>('form');
  const [serviceZone, setServiceZone] = useState<ServiceZone>('서울');
  const [course, setCourse] = useState('B코스 · 아로마 90분 (11만)');
  const [placeType, setPlaceType] = useState<'home' | 'hotel'>('home');
  const [addr, setAddr] = useState('');
  const [payType, setPayType] = useState<'현금' | '계좌이체' | '카드'>('현금');
  const [cashChange, setCashChange] = useState<'exact' | 'needChange'>('exact');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentNotice, setSentNotice] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [isLateNight, setIsLateNight] = useState(false);

  const addrInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const checkKst = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const kstDate = new Date(utc + 9 * 3600000);
      const h = kstDate.getHours();
      setIsOpenNow(h >= 19 || h < 4);
      setIsLateNight(h >= 0 && h < 4);
    };
    checkKst();
  }, [isOpen]);

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      const ua = navigator.userAgent || '';
      setIsIOS(
        /iPad|iPhone|iPod/.test(ua) ||
          (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
      );
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setStep(startStep === 'confirm' ? 'confirm' : 'form');
      setServiceZone(inferZone(regionHint, initialAddr));
      setErrorMsg(null);
      setSentNotice(false);
      if (initialCourse) {
        setCourse(COURSE_MAP[initialCourse] || initialCourse);
      }
      if (initialPlaceType) {
        setPlaceType(initialPlaceType);
      }
      if (initialPayType) {
        setPayType(initialPayType);
      }
      if (initialAddr && initialAddr.trim()) {
        setAddr(initialAddr.trim());
      } else if (addr.trim() && regionHint && addr.trim() === regionHint.trim()) {
        setAddr('');
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialCourse, regionHint, initialAddr, initialPlaceType, initialPayType, startStep]);

  if (!isOpen) return null;

  const cleanAddr = addr.trim();
  const isOutOfArea = serviceZone === 'other' || isOutsideCapital(cleanAddr);
  const isHotelDetected =
    placeType === 'hotel' ||
    /호텔|모텔|스테이|리조트|게스트|숙소|비즈니스|호스텔|inn|hotel|motel/i.test(cleanAddr);

  const finalPay =
    payType === '현금'
      ? cashChange === 'needChange'
        ? '현금 (거스름돈 요청)'
        : '현금'
      : payType;

  const zoneLabel = serviceZone === 'other' ? '수도권 외' : `${serviceZone} 권역`;

  const getSmsBody = () => {
    const lines = [
      '안녕하세요, 아밤 예약 확정 문의드립니다.',
      `- 이용 권역: ${zoneLabel}`,
      `- 희망 코스: ${course}`,
      `- 방문 형태: ${isHotelDetected ? '호텔·숙박업소 (1층 로비 대면결제 후 동행)' : '자택·오피스텔 (대면결제)'}`,
      `- 방문 위치: ${cleanAddr || `${serviceZone} (상세 동·호수는 문자로 안내)`}`,
      `- 현장 결제: ${finalPay} (선입금 0원)`,
      '지금 바로 배차 가능할까요? 도착 예상시간 안내 부탁드립니다.',
    ];
    return lines.join('\n');
  };

  const finalSummary = getSmsBody();
  const phone = '01066072239';
  const getNativeSmsHref = () => {
    const ua = typeof navigator !== 'undefined' ? (navigator.userAgent || '') : '';
    const isApple = isIOS || /iPad|iPhone|iPod/.test(ua) || (typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const sep = isApple ? '&body=' : '?body=';
    return `sms:${phone}${sep}${encodeURIComponent(finalSummary)}`;
  };
  const nativeSmsHref = getNativeSmsHref();

  const logAbamInquiry = (method: string, summaryText: string, prefilledText?: string) => {
    if (isOutOfArea) return;
    fireAbamConversion(method, 110000, prefilledText ?? summaryText);
    try {
      if (typeof window !== 'undefined' && window.fetch) {
        window
          .fetch('/api/audit-log', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            keepalive: true,
            body: JSON.stringify({
              source: 'abam.kr',
              method,
              serviceZone,
              course,
              placeType: isHotelDetected ? 'hotel' : 'home',
              addr: cleanAddr || `${serviceZone} 문자안내`,
              pay: finalPay,
              summary: summaryText,
            }),
          })
          .catch(() => {});
      }
    } catch {}
  };

  const handleConfirmSmsSend = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isOutOfArea) {
      e.preventDefault();
      setErrorMsg('죄송합니다. 아밤은 서울·경기·인천 수도권 전지역만 운영하며 지방·타지역 출장은 불가합니다.');
      return;
    }
    logAbamInquiry('sms_modal_confirmed', finalSummary, finalSummary);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(finalSummary).catch(() => {});
      }
    } catch {}
    setSentNotice(true);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('abam-sms-toast', {
          detail: '문자창으로 연결합니다. 전송 버튼만 눌러주세요! (010-6607-2239)',
        }),
      );
    }
  };

  const handleCallClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isOutOfArea) {
      e.preventDefault();
      setErrorMsg('죄송합니다. 서울·경기·인천 수도권 외 지역은 전화 예약도 불가합니다.');
      return;
    }
    logAbamInquiry('tel_modal', `전화통화클릭 (${zoneLabel} / ${cleanAddr || '미입력'} / ${course})`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="abam-modal-title"
      className="notranslate"
      translate="no"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100000,
        backgroundColor: 'rgba(5, 8, 16, 0.92)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px',
        boxSizing: 'border-box',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '445px',
          maxHeight: 'min(93dvh, 760px)',
          backgroundColor: '#0f172a',
          border: '1.5px solid rgba(238, 193, 75, 0.55)',
          borderRadius: '16px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.92)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          fontFamily: '"Pretendard", "Noto Sans KR", -apple-system, BlinkMacSystemFont, sans-serif',
          color: '#ffffff',
          wordBreak: 'keep-all',
        }}
      >
        {/* 헤더 */}
        <div
          style={{
            padding: '12px 15px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            background: '#161e31',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  color: '#0f172a',
                  backgroundColor: isOpenNow ? '#10b981' : '#c59b27',
                  padding: '2px 7px',
                  borderRadius: '4px',
                }}
              >
                {isLateNight
                  ? '⚡ 심야 실시간 배차중 (04시까지)'
                  : isOpenNow
                  ? '🟢 실시간 영업중 · 25~35분 도착'
                  : '🌙 영업시간 19:00~04:00'}
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  color: '#fde047',
                  backgroundColor: 'rgba(238,193,75,0.14)',
                  border: '1px solid rgba(238,193,75,0.35)',
                  padding: '2px 7px',
                  borderRadius: '4px',
                }}
              >
                통화 없이 문자 1통 완료 · 선입금 0원
              </span>
            </div>
            <h2 id="abam-modal-title" style={{ fontSize: '16.5px', fontWeight: 900, margin: 0, color: '#ffffff' }}>
              {step === 'confirm'
                ? '입력하신 예약 내용이 맞으신가요?'
                : '30초 원터치 간편예약 (서울·경기·인천 전용)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: 'none',
              color: '#cbd5e1',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              fontSize: '20px',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            &times;
          </button>
        </div>

        {step === 'form' ? (
          <>
            <div
              style={{
                padding: '13px 15px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {errorMsg && (
                <div
                  role="alert"
                  style={{
                    backgroundColor: 'rgba(245, 158, 11, 0.18)',
                    border: '1.5px solid #f59e0b',
                    borderRadius: '9px',
                    padding: '9px 11px',
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#fef08a',
                    lineHeight: 1.45,
                  }}
                >
                  ⚠️ {errorMsg}
                </div>
              )}

              {/* 0. 이용 권역 선택 (타 지역 자동 자가진단 필터) */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 800, color: '#fde047' }}>
                    0. 방문 권역 선택 (필수 확인)
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#34d399' }}>서울·경기·인천만 직영 운영</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '5px' }}>
                  {(
                    [
                      { id: '서울', label: '서울 25구' },
                      { id: '경기', label: '경기 전지역' },
                      { id: '인천', label: '인천 권역' },
                      { id: 'other', label: '지방·타지역' },
                    ] as const
                  ).map((z) => {
                    const active = serviceZone === z.id;
                    const isDanger = z.id === 'other';
                    return (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => {
                          setServiceZone(z.id);
                          setErrorMsg(null);
                        }}
                        style={{
                          backgroundColor: active
                            ? isDanger
                              ? 'rgba(239, 68, 68, 0.22)'
                              : 'rgba(238, 193, 75, 0.22)'
                            : '#1e293b',
                          border: active
                            ? isDanger
                              ? '1.5px solid #ef4444'
                              : '1.5px solid #eec14b'
                            : '1px solid #334155',
                          color: active ? (isDanger ? '#fca5a5' : '#fde047') : '#cbd5e1',
                          fontSize: '11.5px',
                          fontWeight: 800,
                          padding: '8px 3px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                        }}
                      >
                        {z.label}
                      </button>
                    );
                  })}
                </div>
                {isOutOfArea && (
                  <div
                    role="status"
                    style={{
                      marginTop: '7px',
                      padding: '10px 12px',
                      borderRadius: '9px',
                      backgroundColor: 'rgba(239, 68, 68, 0.14)',
                      border: '1.5px solid rgba(239, 68, 68, 0.55)',
                      fontSize: '12px',
                      lineHeight: 1.5,
                      color: '#fecaca',
                      fontWeight: 700,
                    }}
                  >
                    ⛔ 죄송합니다. 아밤은 현장 20~35분 직영 도착 유지를 위해 <strong>[서울·경기·인천 수도권 전지역]</strong>만 운영합니다. (지방·충청·강원·경상·전라·제주 출장 불가)
                  </div>
                )}
              </div>

              {/* 1. 코스 선택 */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <label htmlFor="abam-modal-course" style={{ fontSize: '13px', fontWeight: 800, color: '#fde047' }}>
                    1. 코스 선택
                  </label>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: '#cbd5e1' }}>전원 20대 관리사 · 1:1 전담</span>
                </div>
                <AbamCourseDropdown
                  value={course}
                  onChange={(val) => setCourse(val)}
                  selectId="abam-modal-course"
                  selectName="course"
                />
              </div>

              {/* 2. 방문 주소 (호수까지) */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                  <label htmlFor="abam-modal-addr" style={{ fontSize: '13px', fontWeight: 800, color: '#fde047' }}>
                    2. 방문 주소 (동·호수까지)
                  </label>
                  <span style={{ fontSize: '11px', color: '#93c5fd', fontWeight: 700 }}>호수까지 정확히 기재</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '6px' }}>
                  <button
                    type="button"
                    onClick={() => setPlaceType('home')}
                    style={{
                      backgroundColor: placeType === 'home' ? 'rgba(238, 193, 75, 0.2)' : '#1e293b',
                      border: '1.5px solid ' + (placeType === 'home' ? '#eec14b' : '#475569'),
                      color: placeType === 'home' ? '#fde047' : '#cbd5e1',
                      fontSize: '12px',
                      fontWeight: 800,
                      padding: '8px 4px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                    }}
                  >
                    🏡 자택 / 오피스텔
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlaceType('hotel')}
                    style={{
                      backgroundColor: placeType === 'hotel' ? '#f59e0b' : '#1e293b',
                      border: '1.5px solid ' + (placeType === 'hotel' ? '#fbbf24' : '#475569'),
                      color: placeType === 'hotel' ? '#080c16' : '#cbd5e1',
                      fontSize: '12px',
                      fontWeight: 900,
                      padding: '8px 4px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                    }}
                  >
                    🏨 호텔 / 모텔 (숙박업소)
                  </button>
                </div>
                <input
                  ref={addrInputRef}
                  id="abam-modal-addr"
                  name="address"
                  type="text"
                  value={addr}
                  onChange={(e) => {
                    setAddr(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={
                    placeType === 'hotel'
                      ? '예: 역삼동 신라스테이 804호 / OO모텔 502호 (문자로 주셔도 무방)'
                      : '예: 역삼동 OO빌라 302호 (문자로 주셔도 무방)'
                  }
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '11px 12px',
                    backgroundColor: '#1e293b',
                    border: '1.5px solid #64748b',
                    borderRadius: '9px',
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: 600,
                    outline: 'none',
                  }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '5px' }}>
                  <button
                    type="button"
                    onClick={() => setAddr('문자로 상세주소 전달')}
                    style={{
                      fontSize: '11px',
                      color: '#93c5fd',
                      backgroundColor: 'rgba(56,189,248,0.15)',
                      border: '1px solid rgba(56,189,248,0.4)',
                      borderRadius: '6px',
                      padding: '3px 8px',
                      cursor: 'pointer',
                      fontWeight: 800,
                    }}
                  >
                    💬 주소는 문자로 전달하기
                  </button>
                  <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                    입력을 원치 않으시면 비워두셔도 됩니다
                  </span>
                </div>
                {/* 호텔·모텔 및 숙박업소 1층 입구 픽업 필수 표시 */}
                <div
                  style={{
                    marginTop: '6px',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    backgroundColor: isHotelDetected ? 'rgba(245, 158, 11, 0.2)' : 'rgba(30, 41, 59, 0.8)',
                    border: isHotelDetected ? '1.5px solid #f59e0b' : '1px solid rgba(251, 191, 36, 0.35)',
                    fontSize: '11.5px',
                    lineHeight: 1.45,
                    color: isHotelDetected ? '#fef3c7' : '#e2e8f0',
                  }}
                >
                  <strong style={{ color: '#fbbf24' }}>🏨 숙박업소 이용 안내:</strong> 호텔·모텔 등 모든 숙박업소는 도착 시{' '}
                  <strong style={{ color: '#fde047', textDecoration: 'underline' }}>1층 입구에서 운전기사와 대면하여 관리사를 픽업</strong>해 주세요.
                </div>
              </div>

              {/* 3. 결제 방식 (현금 / 계좌이체 / 카드) */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 800, color: '#fde047' }}>
                    3. 결제 방식 선택
                  </span>
                  <span style={{ fontSize: '11px', color: '#6ee7b7', fontWeight: 800 }}>
                    선입금 0원 · 도착 시 대면결제
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '7px' }}>
                  {(
                    [
                      { id: '현금', icon: '💵', label: '현금' },
                      { id: '계좌이체', icon: '📱', label: '계좌이체' },
                      { id: '카드', icon: '💳', label: '카드' },
                    ] as const
                  ).map((item) => {
                    const active = payType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPayType(item.id)}
                        style={{
                          backgroundColor: active ? 'rgba(238,193,75,0.22)' : '#1e293b',
                          border: active ? '2px solid #eec14b' : '1.5px solid #334155',
                          color: active ? '#fde047' : '#e2e8f0',
                          fontSize: '13.5px',
                          fontWeight: 900,
                          padding: '10px 4px',
                          borderRadius: '9px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '5px',
                        }}
                      >
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
                {payType === '현금' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setCashChange('exact')}
                      style={{
                        backgroundColor: cashChange === 'exact' ? 'rgba(34,197,94,0.2)' : '#162032',
                        border: '1px solid ' + (cashChange === 'exact' ? '#22c55e' : '#334155'),
                        color: cashChange === 'exact' ? '#86efac' : '#cbd5e1',
                        fontSize: '11.5px',
                        fontWeight: 800,
                        padding: '6px 8px',
                        borderRadius: '7px',
                        cursor: 'pointer',
                      }}
                    >
                      ✓ 정액 준비 (잔돈 불필요)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCashChange('needChange')}
                      style={{
                        backgroundColor: cashChange === 'needChange' ? 'rgba(245,158,11,0.2)' : '#162032',
                        border: '1px solid ' + (cashChange === 'needChange' ? '#f59e0b' : '#334155'),
                        color: cashChange === 'needChange' ? '#fde047' : '#cbd5e1',
                        fontSize: '11.5px',
                        fontWeight: 800,
                        padding: '6px 8px',
                        borderRadius: '7px',
                        cursor: 'pointer',
                      }}
                    >
                      🪙 거스름돈 준비 요청
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 하단 원터치 문자 예약 버튼 */}
            <div
              style={{
                flexShrink: 0,
                padding: '10px 15px calc(10px + env(safe-area-inset-bottom, 0px))',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                background: '#161e31',
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
              }}
            >
              {isOutOfArea ? (
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    width: '100%',
                    height: '46px',
                    borderRadius: '10px',
                    background: '#334155',
                    border: '1px solid #475569',
                    color: '#e2e8f0',
                    fontWeight: 800,
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  닫기 (수도권 외 출장 미운영)
                </button>
              ) : (
                <>
                  <a
                    href={nativeSmsHref}
                    onClick={handleConfirmSmsSend}
                    style={{
                      width: '100%',
                      height: '48px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)',
                      color: '#080C16',
                      borderRadius: '10px',
                      fontWeight: 900,
                      fontSize: '15px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px rgba(238, 193, 75, 0.45)',
                    }}
                  >
                    <span>💬 [{serviceZone}] {course.split(' (')[0]} · 바로 문자 예약 전송</span>
                  </a>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '2px' }}>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700 }}>
                      🛡️ 선입금 0원 · 도착 확인 후 대면결제
                    </span>
                    <a
                      href="tel:01066072239"
                      onClick={handleCallClick}
                      style={{
                        color: '#6ee7b7',
                        fontWeight: 800,
                        fontSize: '12px',
                        textDecoration: 'none',
                        padding: '4px',
                      }}
                    >
                      📞 전화 010-6607-2239
                    </a>
                  </div>
                </>
              )}
            </div>
          </>
        ) : (
          <>
            {/* STEP 2: 입력한 내용 간략 확인 후 문자 보내기 */}
            <div
              style={{
                padding: '15px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <p style={{ margin: 0, fontSize: '13px', color: '#cbd5e1', lineHeight: 1.45 }}>
                아래 입력하신 내용을 확인하시고 <strong style={{ color: '#fde047' }}>[확인 · 문자 보내기]</strong>를 누르시면 예약 문자가 바로 준비됩니다.
              </p>

              {isLateNight && (
                <div
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid #10b981',
                    borderRadius: '8px',
                    padding: '8px 11px',
                    fontSize: '12px',
                    color: '#6ee7b7',
                    lineHeight: 1.4,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>🌙</span>
                  <strong>심야 즉시 배차 가동 중: 전송 즉시 담당 기사가 배차되어 25~35분 내 신속 도착합니다.</strong>
                </div>
              )}

              <div
                style={{
                  backgroundColor: '#0b1120',
                  border: '1.5px solid rgba(238, 193, 75, 0.55)',
                  borderRadius: '12px',
                  padding: '13px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '9px',
                  fontSize: '13.5px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '7px' }}>
                  <span style={{ color: '#94a3b8', fontWeight: 700, flexShrink: 0 }}>코스</span>
                  <strong style={{ color: '#fde047', textAlign: 'right' }}>{course}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '7px' }}>
                  <span style={{ color: '#94a3b8', fontWeight: 700, flexShrink: 0 }}>방문 주소(호수)</span>
                  <strong style={{ color: '#ffffff', textAlign: 'right' }}>{cleanAddr || '문자로 안내 예정'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                  <span style={{ color: '#94a3b8', fontWeight: 700, flexShrink: 0 }}>결제 방식</span>
                  <strong style={{ color: '#38bdf8', textAlign: 'right' }}>{finalPay} (도착 시 대면결제)</strong>
                </div>
              </div>

              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(245, 158, 11, 0.16)',
                  border: '1.5px solid rgba(245, 158, 11, 0.6)',
                  fontSize: '12px',
                  lineHeight: 1.5,
                  color: '#fef3c7',
                }}
              >
                🏨 <strong>숙박업소 필수 안내:</strong> 호텔·모텔 등 숙박업소의 경우 도착 시 <strong>1층 입구에서 직접 픽업</strong>해 주셔야 합니다.
              </div>

              {sentNotice && (
                <div
                  style={{
                    backgroundColor: 'rgba(34, 197, 94, 0.15)',
                    border: '1px solid #22c55e',
                    borderRadius: '8px',
                    padding: '9px 11px',
                    fontSize: '12px',
                    color: '#bbf7d0',
                    lineHeight: 1.45,
                  }}
                >
                  <strong>✓ 예약 내용이 클립보드에도 자동 복사되었습니다!</strong> 열린 문자 앱에서 전송 버튼만 눌러주세요. (수신: <strong>010-6607-2239</strong>)
                </div>
              )}
            </div>

            <div
              style={{
                flexShrink: 0,
                padding: '10px 15px calc(10px + env(safe-area-inset-bottom, 0px))',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                background: '#161e31',
                display: 'grid',
                gridTemplateColumns: '1fr 1.6fr',
                gap: '8px',
              }}
            >
              <button
                type="button"
                onClick={() => setStep('form')}
                style={{
                  height: '48px',
                  background: '#1e293b',
                  border: '1px solid #475569',
                  color: '#e2e8f0',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  cursor: 'pointer',
                }}
              >
                ← 다시 수정
              </button>
              <a
                href={nativeSmsHref}
                onClick={handleConfirmSmsSend}
                style={{
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)',
                  color: '#080C16',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '15px',
                  textDecoration: 'none',
                  boxShadow: '0 4px 16px rgba(238, 193, 75, 0.45)',
                }}
              >
                <span>✓ 확인 · 문자 보내기</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
