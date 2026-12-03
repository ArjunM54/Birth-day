import React from 'react';
import { SITE_META, WELCOME_SCREEN } from '../data/content';
import { CherryBlossom, PeonyFlower, SunflowerBadge } from './FloralDecorations';

export function WelcomeScreen({ onContinue, hasContinued }) {
  return (
    <section
      id="welcome"
      className="glass-card welcome-hero screen-transition"
      aria-label="Birthday Welcome"
    >
      {/* Orbiting flowers around the card & name */}
      <div className="flower-orbit" style={{ top: '18px', left: '22px' }}>
        <PeonyFlower size={56} />
      </div>
      <div
        className="flower-orbit"
        style={{ top: '20px', right: '26px', animationDelay: '-1.5s' }}
      >
        <SunflowerBadge size={52} />
      </div>
      <div
        className="flower-orbit"
        style={{ bottom: '20px', left: '34px', animationDelay: '-2.6s' }}
      >
        <CherryBlossom size={44} />
      </div>
      <div
        className="flower-orbit"
        style={{ bottom: '18px', right: '34px', animationDelay: '-0.8s' }}
      >
        <PeonyFlower size={46} />
      </div>

      <span
        style={{
          display: 'inline-block',
          padding: '6px 16px',
          borderRadius: '999px',
          background: 'rgba(246, 221, 231, 0.8)',
          border: '1px solid rgba(244, 91, 145, 0.3)',
          color: 'var(--burgundy)',
          fontSize: '0.84rem',
          fontWeight: 600,
          marginBottom: '18px',
        }}
      >
        {WELCOME_SCREEN.badge}
      </span>

      {/* Animated floral ring around her name */}
      <div className="name-bloom-wrap">
        <div
          className="flower-orbit"
          style={{ top: '-18px', left: '-22px', animationDuration: '3.8s' }}
        >
          <CherryBlossom size={38} />
        </div>
        <div
          className="flower-orbit"
          style={{ top: '-16px', right: '-24px', animationDuration: '4.4s', animationDelay: '-1s' }}
        >
          <CherryBlossom size={36} />
        </div>
        <div
          className="flower-orbit"
          style={{ bottom: '-12px', right: '12px', animationDuration: '5s', animationDelay: '-2s' }}
        >
          <SunflowerBadge size={34} />
        </div>

        <h1 className="welcome-title">{WELCOME_SCREEN.heading}</h1>
      </div>

      <p
        className="font-script"
        style={{
          fontSize: '1.5rem',
          color: 'var(--rose-pink)',
          margin: '10px 0 18px',
        }}
      >
        {SITE_META.tagline}
      </p>

      <div
        style={{
          maxWidth: '640px',
          margin: '0 auto 30px',
          color: 'var(--text-dark)',
          fontSize: 'clamp(1rem, 2.2vw, 1.15rem)',
          lineHeight: 1.75,
        }}
      >
        <p style={{ margin: '0 0 8px', fontWeight: 600 }}>{WELCOME_SCREEN.subline1}</p>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>{WELCOME_SCREEN.subline2}</p>
      </div>

      <button type="button" className="btn-floral" onClick={onContinue}>
        <span>{WELCOME_SCREEN.buttonLabel}</span>
        <span aria-hidden="true">{hasContinued ? '👇' : '🌸'}</span>
      </button>
    </section>
  );
}
