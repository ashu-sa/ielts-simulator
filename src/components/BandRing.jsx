import React from 'react';

export default function BandRing({ value, size = 148, stroke = 10, label, sublabel, color = 'var(--accent)', track = 'rgba(255,255,255,.14)', dark = true }) {
  const v = value == null ? 0 : Math.max(0, Math.min(9, Number(value)));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (v / 9) * c;
  return (
    <div className={`band-ring ${dark ? 'dark' : ''}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c - dash}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          opacity={v === 0 ? 0 : 1}
          style={{ transition: 'stroke-dasharray .8s cubic-bezier(.2,.8,.2,1), opacity .3s' }}
        />
      </svg>
      <div className="band-ring-inner">
        <div className="band-ring-value" style={{ fontSize: size * 0.27 }}>{value == null ? '—' : Number(value).toFixed(1)}</div>
        {label && <div className="band-ring-label">{label}</div>}
        {sublabel && <div className="band-ring-sub">{sublabel}</div>}
      </div>
    </div>
  );
}
