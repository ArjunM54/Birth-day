import React, { useMemo } from 'react';

/**
 * Single hanging wisteria cluster SVG in lavender & soft green
 */
function WisteriaCluster({ scale = 1, flip = false }) {
  return (
    <svg
      width={150 * scale}
      height={210 * scale}
      viewBox="0 0 150 210"
      fill="none"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      {/* Vine & leaves */}
      <path
        d="M15 0 C38 22, 65 28, 105 16"
        stroke="#88A97C"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="32" cy="14" rx="14" ry="7" transform="rotate(-18 32 14)" fill="#DDE8D5" stroke="#88A97C" strokeWidth="1" />
      <ellipse cx="64" cy="24" rx="15" ry="7" transform="rotate(14 64 24)" fill="#DDE8D5" stroke="#88A97C" strokeWidth="1" />
      <ellipse cx="98" cy="18" rx="12" ry="6" transform="rotate(-10 98 18)" fill="#DDE8D5" stroke="#88A97C" strokeWidth="1" />

      {/* Hanging lavender wisteria raceme 1 */}
      <g opacity="0.92">
        <line x1="36" y1="20" x2="36" y2="145" stroke="#9B87B3" strokeWidth="1.6" />
        {[
          [36, 36, 12, '#D7C3EC'],
          [26, 48, 11, '#E8DDF2'],
          [46, 50, 11, '#CEB5E8'],
          [32, 66, 11, '#E8DDF2'],
          [43, 72, 10, '#D7C3EC'],
          [28, 86, 10, '#F6DDE7'],
          [41, 92, 9, '#CEB5E8'],
          [35, 108, 9, '#E8DDF2'],
          [31, 124, 7.5, '#D7C3EC'],
          [38, 137, 6.5, '#F6DDE7'],
        ].map(([cx, cy, r, fill], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={r}
            fill={fill}
            stroke="rgba(141, 24, 61, 0.14)"
            strokeWidth="0.8"
          />
        ))}
      </g>

      {/* Hanging wisteria raceme 2 */}
      <g opacity="0.86">
        <line x1="82" y1="22" x2="82" y2="178" stroke="#9B87B3" strokeWidth="1.6" />
        {[
          [82, 34, 12.5, '#CEB5E8'],
          [71, 48, 11.5, '#E8DDF2'],
          [93, 50, 11, '#F6DDE7'],
          [76, 68, 11, '#D7C3EC'],
          [89, 74, 10.5, '#E8DDF2'],
          [73, 92, 9.5, '#CEB5E8'],
          [87, 98, 9.5, '#F6DDE7'],
          [79, 116, 9, '#E8DDF2'],
          [85, 134, 8, '#D7C3EC'],
          [79, 150, 7, '#F6DDE7'],
          [83, 166, 5.5, '#E8DDF2'],
        ].map(([cx, cy, r, fill], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={r}
            fill={fill}
            stroke="rgba(141, 24, 61, 0.14)"
            strokeWidth="0.8"
          />
        ))}
      </g>

      {/* Cherry blossom & peony touch */}
      <g transform="translate(115, 42)">
        <circle cx="0" cy="-7" r="7" fill="#F6DDE7" />
        <circle cx="7" cy="-2" r="7" fill="#F9C9DC" />
        <circle cx="4" cy="6" r="7" fill="#F6DDE7" />
        <circle cx="-5" cy="6" r="7" fill="#F9C9DC" />
        <circle cx="-7" cy="-2" r="7" fill="#F6DDE7" />
        <circle cx="0" cy="0" r="4.5" fill="#F45B91" />
      </g>
    </svg>
  );
}

export function HangingWisteriaCanopy() {
  return (
    <div className="wisteria-canopy" aria-hidden="true">
      <div style={{ display: 'flex', gap: '8px' }}>
        <div className="wisteria-cluster">
          <WisteriaCluster scale={1.05} />
        </div>
        <div className="wisteria-cluster" style={{ display: 'none' }} />
      </div>
      <div className="wisteria-cluster" style={{ opacity: 0.72 }}>
        <WisteriaCluster scale={0.78} />
      </div>
      <div className="wisteria-cluster">
        <WisteriaCluster scale={1.05} flip />
      </div>
    </div>
  );
}

/**
 * Floating pink peonies & cherry blossom petals across the screen
 */
export function FloatingPetals({ burst = false }) {
  const petals = useMemo(() => {
    const count = burst ? 26 : 16;
    const colors = ['#F6DDE7', '#F45B91', '#E8DDF2', '#FAD2E1', '#FFF5EF'];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 7.3 + (i % 3) * 4) % 98}%`,
      size: 13 + (i % 5) * 4,
      dur: `${9 + (i % 6) * 2.2}s`,
      delay: `${-(i * 1.1)}s`,
      drift: `${(i % 2 === 0 ? 1 : -1) * (35 + (i % 4) * 24)}px`,
      spin: `${(i % 2 === 0 ? 1 : -1) * (240 + (i % 3) * 90)}deg`,
      color: colors[i % colors.length],
    }));
  }, [burst]);

  return (
    <div className="petals-layer" aria-hidden="true">
      {petals.map((p) => (
        <svg
          key={p.id}
          className="petal-item"
          width={p.size}
          height={p.size}
          viewBox="0 0 24 24"
          style={{
            left: p.left,
            '--dur': p.dur,
            '--delay': p.delay,
            '--drift': p.drift,
            '--spin': p.spin,
          }}
        >
          <path
            d="M12 2C16.5 5 20 10.5 18 16C16.5 20 13.5 22 12 22C10.5 22 7.5 20 6 16C4 10.5 7.5 5 12 2Z"
            fill={p.color}
            stroke="rgba(141, 24, 61, 0.16)"
            strokeWidth="0.9"
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * Decorative Peony, Sunflower & Cherry Blossom SVG Badges
 */
export function PeonyFlower({ size = 46 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="18" r="13" fill="#F6DDE7" stroke="#F45B91" strokeWidth="1.2" />
      <circle cx="46" cy="28" r="13" fill="#FAD2E1" stroke="#F45B91" strokeWidth="1.2" />
      <circle cx="40" cy="44" r="13" fill="#F6DDE7" stroke="#F45B91" strokeWidth="1.2" />
      <circle cx="24" cy="44" r="13" fill="#FAD2E1" stroke="#F45B91" strokeWidth="1.2" />
      <circle cx="18" cy="28" r="13" fill="#F6DDE7" stroke="#F45B91" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="11" fill="#F45B91" opacity="0.85" />
      <circle cx="32" cy="32" r="5" fill="#FFF5EF" />
    </svg>
  );
}

export function SunflowerBadge({ size = 44 }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {petals.map((deg) => (
        <ellipse
          key={deg}
          cx="32"
          cy="14"
          rx="5"
          ry="12"
          fill="#FFD166"
          stroke="#E6A100"
          strokeWidth="0.8"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="11" fill="#7C4A2D" stroke="#5A331C" strokeWidth="1.5" />
      <circle cx="29" cy="30" r="1.6" fill="#FFD166" opacity="0.7" />
      <circle cx="35" cy="34" r="1.4" fill="#FFD166" opacity="0.7" />
    </svg>
  );
}

export function CherryBlossom({ size = 36 }) {
  const angles = [0, 72, 144, 216, 288];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {angles.map((deg) => (
        <path
          key={deg}
          d="M32 32 C26 20, 25 10, 32 8 C39 10, 38 20, 32 32 Z"
          fill="#F6DDE7"
          stroke="#F45B91"
          strokeWidth="1.1"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="5.5" fill="#F45B91" />
      <circle cx="32" cy="32" r="2.5" fill="#FFF5EF" />
    </svg>
  );
}
