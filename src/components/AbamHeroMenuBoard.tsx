'use client';

import React from 'react';

interface AbamHeroMenuBoardProps {
  onSelectCourse?: (courseLabel: string) => void;
}

const MENU_ROWS = [
  {
    name: '타이',
    rowBg: '#FFFFFF',
    nameColor: '#0F172A',
    priceColor: '#0F172A',
    borderBottom: '1px solid #CBD5E1',
    cells: [
      { price: '70,000원', label: 'A코스 · 건식 타이 60분 (7만)' },
      { price: '100,000원', label: 'A코스 · 건식 타이 90분 (10만)' },
      { price: '120,000원', label: 'A코스 · 건식 타이 120분 (12만)' },
    ],
  },
  {
    name: '아로마',
    rowBg: '#EDE9FE',
    nameColor: '#4C1D95',
    priceColor: '#3B0764',
    borderBottom: '1px solid #CBD5E1',
    cells: [
      { price: '90,000원', label: 'B코스 · 힐링 아로마 60분 (9만)' },
      { price: '110,000원', label: 'B코스 · 힐링 아로마 90분 (11만)' },
      { price: '140,000원', label: 'B코스 · 힐링 아로마 120분 (14만)' },
    ],
  },
  {
    name: '스페셜',
    rowBg: '#FFFBEB',
    nameColor: '#92400E',
    priceColor: '#92400E',
    borderBottom: 'none',
    cells: [
      null,
      { price: '130,000원', label: 'C코스 · 스페셜 90분 (13만)' },
      { price: '160,000원', label: 'C코스 · 스페셜 120분 (16만)' },
    ],
  },
] as const;

/** High-contrast cream/navy/gold Course & Price menu board shared by Landing & all /seo/[keyword] pages. */
export default function AbamHeroMenuBoard({ onSelectCourse }: AbamHeroMenuBoardProps) {
  return (
    <div
      style={{
        marginBottom: '14px',
        background: 'linear-gradient(180deg, #FFFDF7 0%, #FAF3E0 100%)',
        border: '2px solid #EEC14B',
        borderRadius: '16px',
        padding: '14px 12px',
        boxShadow: '0 14px 34px rgba(0, 0, 0, 0.55)',
      }}
    >
      <div
        style={{
          background: '#0F172A',
          border: '1.5px solid #EEC14B',
          borderRadius: '10px',
          padding: '8px 12px',
          marginBottom: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span style={{ fontSize: '13.5px', fontWeight: 900, color: '#EEC14B', letterSpacing: '0.03em' }}>
          코스 &amp; 요금 메뉴판
        </span>
        <span style={{ fontSize: '11px', fontWeight: 900, color: '#0F172A', background: '#EEC14B', padding: '2px 8px', borderRadius: '999px' }}>
          예약금 0원 · 100% 대면결제
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '6px', marginBottom: '10px' }}>
        <div style={{ background: '#FFFFFF', border: '1.5px solid #CBD5E1', borderRadius: '10px', padding: '8px 4px', textAlign: 'center' }}>
          <div style={{ fontSize: '13px', fontWeight: 900, color: '#0F172A' }}>① 타이</div>
          <div style={{ fontSize: '10.5px', color: '#475569', fontWeight: 700, lineHeight: 1.35, marginTop: '3px', wordBreak: 'keep-all' }}>
            건식 지압<br />오일 X
          </div>
        </div>
        <div style={{ background: '#F5F3FF', border: '2px solid #7C3AED', borderRadius: '10px', padding: '8px 4px', textAlign: 'center', position: 'relative' }}>
          <span style={{ position: 'absolute', top: '-8px', right: '4px', background: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)', color: '#FFFFFF', fontSize: '9px', fontWeight: 900, padding: '1px 6px', borderRadius: '4px', boxShadow: '0 2px 6px rgba(124, 58, 237, 0.4)' }}>
            ★ 강력추천
          </span>
          <div style={{ fontSize: '13px', fontWeight: 900, color: '#4C1D95' }}>② 아로마</div>
          <div style={{ fontSize: '10.5px', color: '#5B21B6', fontWeight: 700, lineHeight: 1.35, marginTop: '3px', wordBreak: 'keep-all' }}>
            천연 오일<br />90분 11만 추천
          </div>
        </div>
        <div style={{ background: '#FFFBEB', border: '1.5px solid #D97706', borderRadius: '10px', padding: '8px 4px', textAlign: 'center' }}>
          <div style={{ fontSize: '13px', fontWeight: 900, color: '#92400E' }}>③ 스페셜</div>
          <div style={{ fontSize: '10.5px', color: '#B45309', fontWeight: 700, lineHeight: 1.35, marginTop: '3px', wordBreak: 'keep-all' }}>
            타이 + 아로마<br />복합 케어
          </div>
        </div>
      </div>

      <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1.5px solid #0F172A', background: '#FFFFFF' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', textAlign: 'center' }}>
          <thead>
            <tr style={{ background: '#0F172A' }}>
              <th style={{ padding: '8px 4px', fontSize: '12px', fontWeight: 900, color: '#EEC14B', width: '22%', borderRight: '1px solid #334155' }}>코스</th>
              <th style={{ padding: '8px 4px', fontSize: '12px', fontWeight: 900, color: '#FFFFFF', width: '26%', borderRight: '1px solid #334155' }}>60분</th>
              <th style={{ padding: '8px 4px', fontSize: '12px', fontWeight: 900, color: '#FFFFFF', width: '26%', borderRight: '1px solid #334155' }}>90분</th>
              <th style={{ padding: '8px 4px', fontSize: '12px', fontWeight: 900, color: '#FFFFFF', width: '26%' }}>120분</th>
            </tr>
          </thead>
          <tbody>
            {MENU_ROWS.map((row) => (
              <tr key={row.name} style={{ background: row.rowBg, borderBottom: row.borderBottom }}>
                <td style={{ padding: '9px 4px', fontSize: '13px', fontWeight: 900, color: row.nameColor, borderRight: '1px solid #CBD5E1' }}>
                  {row.name}
                </td>
                {row.cells.map((cell, idx) => {
                  const isFeaturedCell = row.name === '아로마' && idx === 1;
                  return (
                    <td
                      key={idx}
                      style={{
                        padding: isFeaturedCell ? '2px' : cell ? '2px' : '9px 4px',
                        borderRight: isFeaturedCell ? '2.5px solid #6D28D9' : idx < 2 ? '1px solid #CBD5E1' : 'none',
                        borderLeft: isFeaturedCell ? '2.5px solid #6D28D9' : undefined,
                        borderTop: isFeaturedCell ? '2.5px solid #6D28D9' : undefined,
                        borderBottom: isFeaturedCell ? '2.5px solid #6D28D9' : undefined,
                        background: isFeaturedCell ? 'linear-gradient(180deg, #F5F3FF 0%, #DDD6FE 100%)' : undefined,
                        boxShadow: isFeaturedCell ? 'inset 0 0 0 1px #FFFFFF' : undefined,
                        fontSize: '13px',
                        fontWeight: 800,
                        color: '#94A3B8',
                      }}
                    >
                      {cell ? (
                        <button
                          type="button"
                          data-abam-open-modal={onSelectCourse ? undefined : 'true'}
                          onClick={onSelectCourse ? () => onSelectCourse(cell.label) : undefined}
                          style={{
                            width: '100%',
                            background: 'transparent',
                            border: 'none',
                            color: isFeaturedCell ? '#4C1D95' : row.priceColor,
                            fontSize: isFeaturedCell ? '13.5px' : '13.5px',
                            fontWeight: 900,
                            padding: isFeaturedCell ? '4px 2px' : '7px 2px',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '2px',
                            lineHeight: 1.15,
                          }}
                        >
                          {isFeaturedCell && (
                            <span style={{ fontSize: '9px', fontWeight: 900, color: '#FFFFFF', background: '#6D28D9', padding: '1px 5px', borderRadius: '4px', letterSpacing: '-0.02em' }}>
                              ★ 강력추천
                            </span>
                          )}
                          <span>{cell.price}</span>
                        </button>
                      ) : (
                        '—'
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ fontSize: '11px', color: '#475569', fontWeight: 700, textAlign: 'center', marginTop: '7px' }}>
        ▲ 원하시는 가격을 누르면 해당 코스로 바로 예약 연결
      </div>
    </div>
  );
}
