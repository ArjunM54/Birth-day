import React from 'react';
import { CherryBlossom, PeonyFlower, SunflowerBadge } from './FloralDecorations';

function LaptopIllustration() {
  return (
    <svg
      width="156"
      height="118"
      viewBox="0 0 180 132"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', margin: '0 auto 18px', filter: 'drop-shadow(0 10px 20px rgba(141, 24, 61, 0.14))' }}
    >
      {/* Soft pastel floral halo behind laptop */}
      <circle cx="90" cy="60" r="48" fill="#F6DDE7" opacity="0.65" />
      <circle cx="122" cy="48" r="24" fill="#E8DDF2" opacity="0.7" />

      {/* Laptop screen lid */}
      <rect
        x="34"
        y="22"
        width="112"
        height="72"
        rx="10"
        fill="#FFFFFF"
        stroke="#8D183D"
        strokeWidth="2.6"
      />
      {/* Inner screen */}
      <rect
        x="42"
        y="30"
        width="96"
        height="56"
        rx="6"
        fill="url(#laptopFloralGrad)"
        stroke="#F45B91"
        strokeWidth="1.2"
      />
      <defs>
        <linearGradient id="laptopFloralGrad" x1="42" y1="30" x2="138" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5EF" />
          <stop offset="55%" stopColor="#F6DDE7" />
          <stop offset="100%" stopColor="#E8DDF2" />
        </linearGradient>
      </defs>

      {/* Cute blossom on screen */}
      <circle cx="90" cy="54" r="9" fill="#F45B91" opacity="0.85" />
      <circle cx="82" cy="50" r="6" fill="#F6DDE7" />
      <circle cx="98" cy="50" r="6" fill="#F6DDE7" />
      <circle cx="85" cy="61" r="6" fill="#F6DDE7" />
      <circle cx="95" cy="61" r="6" fill="#F6DDE7" />
      <circle cx="90" cy="54" r="4" fill="#FFF5EF" />
      <rect x="66" y="73" width="48" height="5" rx="2.5" fill="#8D183D" opacity="0.3" />

      {/* Laptop base */}
      <path
        d="M20 96 H160 L168 108 C169 111 166 114 162 114 H18 C14 114 11 111 12 108 L20 96 Z"
        fill="#FFF5EF"
        stroke="#8D183D"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect x="76" y="101" width="28" height="4" rx="2" fill="#F45B91" opacity="0.55" />
    </svg>
  );
}

export function MobileRestrictionScreen() {
  return (
    <main
      className="envelope-stage screen-transition"
      aria-label="Laptop Only Surprise Restriction"
      style={{ minHeight: '100vh', padding: '72px 18px 48px' }}
    >
      <div
        className="glass-card"
        style={{
          maxWidth: '480px',
          width: '100%',
          padding: '38px 24px 34px',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        {/* Floating Corner Flowers */}
        <div
          className="flower-orbit"
          style={{ top: '-18px', left: '-12px', pointerEvents: 'none' }}
        >
          <PeonyFlower size={50} />
        </div>
        <div
          className="flower-orbit"
          style={{ top: '-16px', right: '-12px', animationDelay: '-1.4s', pointerEvents: 'none' }}
        >
          <SunflowerBadge size={46} />
        </div>
        <div
          className="flower-orbit"
          style={{ bottom: '-14px', left: '16px', animationDelay: '-2.2s', pointerEvents: 'none' }}
        >
          <CherryBlossom size={38} />
        </div>
        <div
          className="flower-orbit"
          style={{ bottom: '-14px', right: '16px', animationDelay: '-0.7s', pointerEvents: 'none' }}
        >
          <CherryBlossom size={38} />
        </div>

        <LaptopIllustration />

        <div
          style={{
            color: 'var(--text-dark)',
            fontSize: '1.03rem',
            lineHeight: 1.75,
          }}
        >
          <p
            className="font-heading"
            style={{
              margin: '0 0 14px',
              fontSize: 'clamp(1.32rem, 4.8vw, 1.68rem)',
              fontWeight: 700,
              color: 'var(--burgundy)',
              lineHeight: 1.35,
            }}
          >
            Enaku theriyum nee avasara paduva! 😂
          </p>

          <p style={{ margin: '0 0 8px', color: 'var(--text-muted)' }}>
            Aana indha surprise mobile la paaka mudiyadhu.
          </p>

          <p
            style={{
              margin: '0 0 14px',
              fontWeight: 700,
              color: 'var(--burgundy)',
              background: 'rgba(246, 221, 231, 0.72)',
              display: 'inline-block',
              padding: '6px 16px',
              borderRadius: '999px',
              border: '1px solid rgba(244, 91, 145, 0.32)',
            }}
          >
            Laptop la mattum dhaan paaka mudiyum!
          </p>

          <p style={{ margin: '0 0 8px', fontWeight: 500 }}>
            So, laptop la open panni paaru.
          </p>

          <p
            className="font-script"
            style={{
              margin: '10px 0 0',
              fontSize: '1.55rem',
              fontWeight: 700,
              color: 'var(--rose-pink)',
            }}
          >
            Unakkaga oru surprise wait pannitu irukku! 🌸
          </p>
        </div>
      </div>
    </main>
  );
}
