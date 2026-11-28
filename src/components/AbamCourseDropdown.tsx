'use client';

import React, { useState, useRef, useEffect } from 'react';

export interface AbamCourseOption {
  label: string;
  duration: string;
  desc: string;
  price: string;
  tag: string;
  value: string;
}

export interface AbamCourseCategory {
  name: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  color: string;
  options: AbamCourseOption[];
}

export const ABAM_COURSE_CATEGORIES: AbamCourseCategory[] = [
  {
    name: 'A코스 · 건식 타이 지압',
    badge: '추천',
    badgeBg: '#0284c7',
    badgeColor: '#ffffff',
    color: '#38bdf8',
    options: [
      { label: 'A코스 60분', duration: '60분', desc: '', price: '80,000원', tag: '', value: 'A코스 · 타이 60분 (8만)' },
      { label: 'A코스 90분', duration: '90분', desc: '', price: '100,000원', tag: '추천', value: 'A코스 · 타이 90분 (10만)' },
      { label: 'A코스 120분', duration: '120분', desc: '', price: '120,000원', tag: '', value: 'A코스 · 타이 120분 (12만)' },
    ]
  },
  {
    name: 'B코스 · 힐링 아로마 테라피',
    badge: 'BEST',
    badgeBg: '#f59e0b',
    badgeColor: '#0f172a',
    color: '#fbbf24',
    options: [
      { label: 'B코스 60분', duration: '60분', desc: '', price: '90,000원', tag: '', value: 'B코스 · 아로마 60분 (9만)' },
      { label: 'B코스 90분', duration: '90분', desc: '', price: '110,000원', tag: 'BEST', value: 'B코스 · 아로마 90분 (11만)' },
      { label: 'B코스 120분', duration: '120분', desc: '', price: '140,000원', tag: '', value: 'B코스 · 아로마 120분 (14만)' },
    ]
  },
  {
    name: 'C코스 · 스페셜 (건식타이+힐링아로마 포함)',
    badge: 'VIP 로얄',
    badgeBg: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    badgeColor: '#ffffff',
    color: '#e879f9',
    options: [
      { label: 'C코스 90분', duration: '90분', desc: '', price: '120,000원', tag: 'VIP 추천', value: 'C코스 · 스페셜 90분 (12만)' },
      { label: 'C코스 120분', duration: '120분', desc: '', price: '160,000원', tag: 'VIP', value: 'C코스 · 스페셜 120분 (16만)' },
    ]
  }
];

export function getAbamCourseDisplay(val: string) {
  for (const cat of ABAM_COURSE_CATEGORIES) {
    for (const opt of cat.options) {
      if (opt.value === val) {
        return {
          categoryName: cat.name,
          color: cat.color,
          label: opt.label,
          desc: '',
          price: opt.price,
          badge: opt.tag || cat.badge,
          badgeBg: opt.tag === 'BEST' ? '#f59e0b' : (opt.tag.includes('VIP') ? 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)' : (opt.tag === '추천' ? '#0284c7' : cat.badgeBg)),
          badgeColor: opt.tag === 'BEST' ? '#0f172a' : '#ffffff'
        };
      }
    }
  }
  return {
    categoryName: 'B코스 · 힐링 아로마 테라피',
    color: '#fbbf24',
    label: 'B코스 90분',
    desc: '',
    price: '110,000원',
    badge: 'BEST',
    badgeBg: '#f59e0b',
    badgeColor: '#0f172a'
  };
}

interface Props {
  value: string;
  onChange: (val: string) => void;
  selectId: string;
  selectName?: string;
}

export default function AbamCourseDropdown({ value, onChange, selectId, selectName = 'course' }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = getAbamCourseDisplay(value);

  useEffect(() => {
    function handleDocClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('click', handleDocClick);
    }
    return () => {
      document.removeEventListener('click', handleDocClick);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      {/* Trigger Button */}
      <button
        type="button"
        id={`${selectId}-trigger`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '11px 12px',
          backgroundColor: '#1e293b',
          border: '1.5px solid #c59b27',
          borderRadius: '9px',
          color: '#ffffff',
          fontSize: '14px',
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          textAlign: 'left',
          boxShadow: isOpen ? '0 0 0 2px rgba(238,193,75,0.45)' : 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, overflow: 'hidden' }}>
          <span style={{ color: selected.color, fontSize: '13px', fontWeight: 800, flexShrink: 0 }}>
            ●
          </span>
          <span style={{ fontWeight: 800, whiteSpace: 'nowrap' }}>
            [{selected.label}]
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0, marginLeft: 'auto' }}>
          {selected.badge && (
            <span
              style={{
                fontSize: '10px',
                fontWeight: 800,
                padding: '1px 5px',
                borderRadius: '4px',
                background: selected.badgeBg,
                color: selected.badgeColor,
                flexShrink: 0,
              }}
            >
              {selected.badge}
            </span>
          )}
          <span style={{ color: selected.color, fontSize: '12.5px', fontWeight: 700, whiteSpace: 'nowrap' }}>
            {selected.price}
          </span>
          <span style={{ color: '#fde047', fontSize: '11px', marginLeft: '2px', flexShrink: 0 }}>
            {isOpen ? '▲' : '▼'}
          </span>
        </div>
      </button>

      {/* Hidden Native Select for Browser Autofill / Accessibility / Standard DOM Inspection */}
      <select
        id={selectId}
        name={selectName}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0,
          pointerEvents: 'none',
          zIndex: -1,
        }}
      >
        {ABAM_COURSE_CATEGORIES.map((cat) => (
          <optgroup key={cat.name} label={cat.name}>
            {cat.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label} — {opt.price} {opt.tag ? `(${opt.tag})` : ''}
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      {/* Custom Dropdown List */}
      {isOpen && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            backgroundColor: '#0b1120',
            border: '1.5px solid #c59b27',
            borderRadius: '11px',
            boxShadow: '0 14px 35px rgba(0,0,0,0.85)',
            zIndex: 60,
            maxHeight: '380px',
            overflowY: 'auto',
            padding: '4px 0',
          }}
        >
          {ABAM_COURSE_CATEGORIES.map((cat, catIdx) => (
            <div key={cat.name}>
              {/* Category Header */}
              <div
                style={{
                  padding: '8px 12px',
                  backgroundColor: '#162238',
                  color: cat.color,
                  fontSize: '12px',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <span>{cat.name}</span>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    padding: '1px 5px',
                    borderRadius: '4px',
                    backgroundColor: cat.badgeBg,
                    color: cat.badgeColor,
                  }}
                >
                  {cat.badge}
                </span>
              </div>

              {/* Course Options */}
              <div style={{ padding: '3px 5px' }}>
                {cat.options.map((opt) => {
                  const isCurrent = value === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isCurrent}
                      onClick={() => {
                        onChange(opt.value);
                        setIsOpen(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '9px 10px',
                        margin: '2px 0',
                        boxSizing: 'border-box',
                        backgroundColor: isCurrent ? 'rgba(238, 193, 75, 0.16)' : 'transparent',
                        border: isCurrent ? `1px solid ${cat.color}` : '1px solid transparent',
                        borderRadius: '7px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'background-color 0.12s ease',
                      }}
                    >
                      {/* Left: Time and duration only (No weird sub-descriptions) */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                        <span style={{ fontSize: '10px', color: isCurrent ? cat.color : '#64748b', flexShrink: 0 }}>
                          {isCurrent ? '●' : '○'}
                        </span>
                        <span style={{ fontSize: '13.5px', fontWeight: isCurrent ? 800 : 700, color: isCurrent ? cat.color : '#ffffff', whiteSpace: 'nowrap' }}>
                          {opt.duration}
                        </span>
                      </div>

                      {/* Right: Badge & Price (Badge BEFORE Price) */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0, marginLeft: '8px' }}>
                        {opt.tag && (
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 800,
                              padding: '1px 5px',
                              borderRadius: '3px',
                              background: opt.tag === 'BEST' ? '#f59e0b' : (opt.tag.includes('VIP') ? 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)' : '#0284c7'),
                              color: opt.tag === 'BEST' ? '#0f172a' : '#ffffff',
                              letterSpacing: '-0.2px',
                            }}
                          >
                            {opt.tag}
                          </span>
                        )}
                        <span style={{ fontSize: '13px', fontWeight: 800, color: isCurrent ? cat.color : '#e2e8f0' }}>
                          {opt.price}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Category Divider */}
              {catIdx < ABAM_COURSE_CATEGORIES.length - 1 && (
                <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.12)', margin: '4px 8px' }} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
