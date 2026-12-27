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
        borderBottom: isGreen ? '1px solid rgba(52,211,153,0.45)' : '1px solid rgba(239,68,68,0.45)',
        padding: '0 10px',
        height: '28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        zIndex: 40,
      }}
    >
      <button
        type="button"
        data-abam-open-modal="true"
        data-abam-region={hubName}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          color: '#ffffff',
          fontSize: 'clamp(10.5px, 2.8vw, 12px)',
          fontWeight: 800,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          maxWidth: '100%',
          lineHeight: 1,
          letterSpacing: '-0.2px',
        }}
      >
        {isOpen ? (
          <>
            <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: '#34d399', boxShadow: '0 0 6px #34d399', flexShrink: 0 }}></span>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
              <strong style={{ color: '#6ee7b7' }}>실시간 영업중 (19:00~05:00)</strong> · {hubName} 25~35분 도착 · 100% 대면결제
            </span>
          </>
        ) : (
          <>
            <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 6px #ef4444', flexShrink: 0 }}></span>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
              <strong style={{ color: '#fca5a5' }}>지금은 영업시간이 아닙니다 · 매일 19:00 ~ 05:00</strong>
            </span>
          </>
        )}
      </button>
    </aside>
  );
}
