'use client';

import React, { useEffect, useState } from 'react';
import { fireAbamConversion } from '../lib/ads-config';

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
  startStep?: 'form' | 'confirm';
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
};

export default function AbamBookingGuideModal({
  isOpen,
  onClose,
  initialCourse,
  regionHint,
}: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setCopied(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const courseText = (initialCourse && COURSE_MAP[initialCourse]) || initialCourse || 'A코스 · 타이 60분 (8만)';
  const regionText = regionHint || '서울·경기·인천 전지역';
  const phone = '010-6607-2239';
  const phoneRaw = '01066072239';

  const isApple = typeof navigator !== 'undefined' && (/iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  const sep = isApple ? '&body=' : '?body=';
  const smsBody = `[아밤 빠른예약]\n• 코스: ${courseText}\n• 지역: ${regionText}\n• 결제: 100% 도착 시 대면결제 (선입금 0원)\n\n지금 바로 이용 가능한가요?`;
  const smsHref = `sms:${phoneRaw}${sep}${encodeURIComponent(smsBody)}`;
  const telHref = `tel:${phoneRaw}`;

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(`${smsBody}\n\n[예약 문의: ${phone}]`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
      fireAbamConversion('modal_copy_sms');
    } catch {
      // fallback
    }
  };

  const handleSmsClick = () => {
    fireAbamConversion('modal_direct_sms');
  };

  const handleTelClick = () => {
    fireAbamConversion('modal_direct_call');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'rgba(0, 0, 0, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          background: 'linear-gradient(180deg, #131b2e 0%, #0d1322 100%)',
          border: '1px solid #2a3956',
          borderRadius: '20px',
          padding: '24px',
          color: '#f8fafc',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.75)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.08)',
            border: 'none',
            color: '#94a3b8',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          ✕
        </button>

        {/* Header Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(34, 197, 94, 0.15)', border: '1px solid rgba(34, 197, 94, 0.4)', borderRadius: '999px', padding: '4px 12px', marginBottom: '14px' }}>
          <span style={{ color: '#4ade80', fontSize: '13px', fontWeight: 800 }}>🛡️ 선입금 0원 · 100% 현장 대면결제</span>
        </div>

        {/* Title */}
        <h3 style={{ fontSize: '20px', fontWeight: 900, color: '#f8fafc', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>
          아밤 24시간 안심 예약센터
        </h3>
        <p style={{ fontSize: '13px', color: '#94a3b8', margin: '0 0 18px 0', lineHeight: 1.5 }}>
          예약금·보증금 요구는 100% 사기입니다.<br />
          아밤은 관리사 도착 후 직접 확인하시고 결제합니다.
        </p>

        {/* Selected Course Card */}
        <div style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid #1e293b', borderRadius: '14px', padding: '14px 16px', marginBottom: '20px' }}>
          <div style={{ fontSize: '12px', color: '#eec14b', fontWeight: 700, marginBottom: '4px' }}>선택 코스</div>
          <div style={{ fontSize: '16px', fontWeight: 800, color: '#f8fafc' }}>{courseText}</div>
          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>도착 가능 지역: {regionText} (평균 30분 도착)</div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a
            href={smsHref}
            onClick={handleSmsClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '14px 20px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #EEC14B 0%, #D4A528 100%)',
              color: '#080c16',
              fontWeight: 900,
              fontSize: '15px',
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(238, 193, 75, 0.35)',
            }}
          >
            <span>💬</span>
            <span>1-Tap 문자예약 바로가기</span>
          </a>

          <a
            href={telHref}
            onClick={handleTelClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '13px 20px',
              borderRadius: '12px',
              background: '#1e293b',
              border: '1px solid #334155',
              color: '#f8fafc',
              fontWeight: 800,
              fontSize: '15px',
              textDecoration: 'none',
            }}
          >
            <span>📞</span>
            <span>전화 즉시상담 ({phone})</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '10px 16px',
              borderRadius: '10px',
              background: 'transparent',
              border: '1px dashed #475569',
              color: copied ? '#4ade80' : '#cbd5e1',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              marginTop: '4px',
            }}
          >
            <span>{copied ? '✓' : '📋'}</span>
            <span>{copied ? '예약문자 양식이 복사되었습니다!' : '예약문자 내용 복사하기'}</span>
          </button>
        </div>

        {/* Bottom Note */}
        <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '11.5px', color: '#64748b', lineHeight: 1.4 }}>
          ※ 개인정보 입력 없이 문자/전화로 1초 만에 즉시 배차 가능합니다.
        </div>
      </div>
    </div>
  );
}
