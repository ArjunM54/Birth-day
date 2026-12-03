import React, { useState } from 'react';
import { SECRET_LETTER_SCREEN } from '../data/content';
import { CherryBlossom, PeonyFlower, SunflowerBadge } from './FloralDecorations';

export function SecretLetterScreen({ onOpenComplete }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpenComplete();
    }, 1750);
  };

  return (
    <section className="envelope-stage screen-transition" aria-label="Secret Letter">
      <div className="glass-card envelope-card">
        {/* Decorative Corner Flowers */}
        <div style={{ position: 'absolute', top: '-18px', left: '-14px', pointerEvents: 'none' }}>
          <PeonyFlower size={54} />
        </div>
        <div style={{ position: 'absolute', top: '-16px', right: '-12px', pointerEvents: 'none' }}>
          <SunflowerBadge size={48} />
        </div>
        <div style={{ position: 'absolute', bottom: '-14px', left: '18px', pointerEvents: 'none' }}>
          <CherryBlossom size={38} />
        </div>
        <div style={{ position: 'absolute', bottom: '-14px', right: '18px', pointerEvents: 'none' }}>
          <CherryBlossom size={38} />
        </div>

        <p
          style={{
            margin: '0 0 6px',
            fontSize: '0.88rem',
            fontWeight: 600,
            color: 'var(--rose-pink)',
            letterSpacing: '0.04em',
          }}
        >
          {SECRET_LETTER_SCREEN.peekNote}
        </p>

        <h1
          className="font-heading"
          style={{
            fontSize: 'clamp(1.8rem, 4.5vw, 2.4rem)',
            color: 'var(--burgundy)',
            margin: '6px 0 12px',
          }}
        >
          {SECRET_LETTER_SCREEN.greeting}
        </h1>

        <div style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '18px' }}>
          {SECRET_LETTER_SCREEN.lines.map((line, i) => (
            <p key={i} style={{ margin: '4px 0', fontWeight: i === 2 ? 600 : 400 }}>
              {line}
            </p>
          ))}
        </div>

        {/* Animated Pastel Envelope */}
        <div
          className={`envelope-wrapper ${isOpening ? 'is-open' : ''}`}
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpen();
          }}
          aria-label={SECRET_LETTER_SCREEN.buttonLabel}
        >
          <div className="envelope-back" />

          {/* Emerging Handwritten Letter */}
          <div className="envelope-letter-sheet">
            <span style={{ fontSize: '1.35rem', marginBottom: '4px' }}>🌸💌🌸</span>
            <p
              className="font-script"
              style={{
                margin: 0,
                fontSize: '1.55rem',
                color: 'var(--burgundy)',
                lineHeight: 1.25,
              }}
            >
              Happy Birthday Usha!
            </p>
            <p
              style={{
                margin: '6px 0 0',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
              }}
            >
              Bestie surprise open aagudhu... ✨
            </p>
          </div>

          <div className="envelope-pocket" />
          <div className="envelope-flap" />
          <div className="wax-seal" title="Click panni open pannu!">
            💗
          </div>
        </div>

        <button
          type="button"
          className="btn-floral"
          onClick={handleOpen}
          disabled={isOpening}
          style={{ animation: isOpening ? 'none' : 'pulseGlow 2.4s infinite' }}
        >
          {isOpening ? 'Letter Open Aagudhu... 🌸' : SECRET_LETTER_SCREEN.buttonLabel}
        </button>
      </div>
    </section>
  );
}
