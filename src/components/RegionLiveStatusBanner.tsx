'use client';

import React, { useEffect, useState } from 'react';

export default function RegionLiveStatusBanner({ hubName }: { hubName: string }) {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const kst = new Date(utc + 9 * 3600000);
      const h = kst.getHours();
      setIsOpen(h >= 19 || h < 5);
    };
    updateStatus();
    const timer = setInterval(updateStatus, 60000);
    return () => clearInterval(timer);
  }, []);

  const isGreen = isOpen;

  return (
    <aside
      style={{
        background: isGreen
          ? 'linear-gradient(90deg, #032014 0%, #064e3b 50%, #032014 100%)'
          : 'linear-gradient(90deg, #1f0707 0%, #3a0d0d 50%, #1f0707 100%)',
        borderBottom: isGreen ? '2px solid #34d399' : '2px solid #ef4444',
        padding: '10px 16px',
        textAlign: 'center',
        boxShadow: isGreen
          ? '0 4px 20px rgba(16,185,129,0.28)'
          : '0 4px 20px rgba(239,68,68,0.25)',
        position: 'relative',
        zIndex: 40,
      }}
    >
      <div
        className="abam-sub-banner-inner"
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          fontSize: '13px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', textAlign: 'left', flexWrap: 'wrap' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 8px',
              borderRadius: '999px',
              background: isGreen ? '#10b981' : '#ef4444',
              color: isGreen ? '#09111f' : '#ffffff',
              fontWeight: 900,
              fontSize: '11px',
            }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#ffffff' }}></span>
            {isOpen ? '실시간 영업중' : '영업 종료'}
          </span>
          <span style={{ color: '#ffffff', fontWeight: 800, fontSize: '13px' }}>
            {isOpen ? (
              <>
                🟢 <strong style={{ color: '#6ee7b7' }}>{hubName} 지금 즉시 이용 가능</strong> (출장비 0원 · 25~35분 신속 도착)
              </>
            ) : (
              <>
                🔴 <strong style={{ color: '#fca5a5' }}>{hubName} 영업시간: 매일 19:00 ~ 05:00</strong> · 전원 20대 관리사 · 100% 대면결제
              </>
            )}
          </span>
        </div>
        <button
          type="button"
          data-abam-open-modal="true"
          data-abam-region={hubName}
          style={{
            color: isGreen ? '#022c22' : '#080c16',
            fontSize: '11.5px',
            fontWeight: 900,
            background: isGreen
              ? 'linear-gradient(135deg, #34d399 0%, #10b981 100%)'
              : 'linear-gradient(135deg, #fde047 0%, #f59e0b 100%)',
            padding: '5px 11px',
            borderRadius: '7px',
            border: 'none',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
          }}
        >
          💬 문자·전화 문의 →
        </button>
      </div>
    </aside>
  );
}
