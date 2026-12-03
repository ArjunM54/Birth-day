import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { FINAL_SURPRISE_SECTION } from '../data/content';
import { CherryBlossom, PeonyFlower, SunflowerBadge } from './FloralDecorations';
import { HighFiveSketch } from './FriendshipSketches';

export function FinalSurpriseSection({ onCelebratePetals, onReplay, highFiveImageSrc }) {
  const [revealed, setRevealed] = useState(false);

  const handleFinalSurprise = () => {
    setRevealed(true);
    if (typeof onCelebratePetals === 'function') {
      onCelebratePetals();
    }

    const colors = ['#F45B91', '#F6DDE7', '#E8DDF2', '#8D183D', '#FFD166', '#DDE8D5'];
    confetti({
      particleCount: 110,
      spread: 95,
      origin: { y: 0.6 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 110,
        origin: { y: 0.5 },
        colors,
      });
    }, 350);
  };

  return (
    <section id="final" className="section-block" aria-label="Final Surprise Garden">
      <div className="section-header">
        <h2 className="section-title">{FINAL_SURPRISE_SECTION.heading}</h2>
      </div>

      <div className="glass-card bloom-garden-stage">
        {/* Garden Corners */}
        <div style={{ position: 'absolute', top: '16px', left: '16px', opacity: 0.9 }}>
          <SunflowerBadge size={50} />
        </div>
        <div style={{ position: 'absolute', top: '16px', right: '16px', opacity: 0.9 }}>
          <PeonyFlower size={50} />
        </div>

        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto 28px',
            fontSize: 'clamp(1rem, 2.2vw, 1.15rem)',
            lineHeight: 1.75,
            color: 'var(--text-dark)',
          }}
        >
          {FINAL_SURPRISE_SECTION.introLines.map((line, i) => (
            <p key={i} style={{ margin: '0 0 8px', fontWeight: i === 2 ? 600 : 400 }}>
              {line}
            </p>
          ))}
        </div>

        {!revealed ? (
          <button
            type="button"
            className="btn-floral"
            onClick={handleFinalSurprise}
            style={{ animation: 'pulseGlow 2.4s infinite' }}
          >
            {FINAL_SURPRISE_SECTION.buttonLabel}
          </button>
        ) : (
          <div className="screen-transition">
            {/* Blooming Flower Garden Row */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '16px',
                flexWrap: 'wrap',
                marginBottom: '22px',
              }}
              aria-hidden="true"
            >
              <span className="blooming-flower-pop" style={{ animationDelay: '0s' }}>
                <CherryBlossom size={44} />
              </span>
              <span className="blooming-flower-pop" style={{ animationDelay: '0.12s' }}>
                <PeonyFlower size={54} />
              </span>
              <span className="blooming-flower-pop" style={{ animationDelay: '0.24s' }}>
                <SunflowerBadge size={56} />
              </span>
              <span className="blooming-flower-pop" style={{ animationDelay: '0.36s' }}>
                <PeonyFlower size={54} />
              </span>
              <span className="blooming-flower-pop" style={{ animationDelay: '0.48s' }}>
                <CherryBlossom size={44} />
              </span>
            </div>

            <div
              style={{
                maxWidth: '580px',
                margin: '0 auto 28px',
                padding: '24px 20px',
                borderRadius: '24px',
                background: 'linear-gradient(155deg, rgba(255, 245, 239, 0.96), rgba(246, 221, 231, 0.7))',
                border: '1.5px solid rgba(244, 91, 145, 0.35)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {FINAL_SURPRISE_SECTION.afterClickLines.map((line, i) => (
                <p
                  key={i}
                  className={i === 2 ? 'font-heading' : undefined}
                  style={{
                    margin: i === 2 ? '10px 0 0' : '0 0 6px',
                    fontSize: i === 2 ? 'clamp(1.45rem, 3.2vw, 2rem)' : '1.15rem',
                    fontWeight: 700,
                    color: i === 2 ? 'var(--burgundy)' : 'var(--rose-pink)',
                  }}
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Final Best Friends High-Five Illustration */}
            <div
              style={{
                maxWidth: '460px',
                margin: '0 auto 24px',
                padding: '14px',
                borderRadius: '24px',
                background: 'rgba(255, 255, 255, 0.85)',
                border: '1.5px solid rgba(244, 91, 145, 0.25)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div
                style={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  aspectRatio: '4 / 3',
                  background: 'var(--cream)',
                }}
              >
                {highFiveImageSrc ? (
                  <img
                    src={highFiveImageSrc}
                    alt="Boy and girl best friends giving a celebratory high-five"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <HighFiveSketch />
                )}
              </div>
              <p
                style={{
                  margin: '12px 0 2px',
                  fontWeight: 600,
                  color: 'var(--burgundy)',
                  fontSize: '0.95rem',
                }}
              >
                {FINAL_SURPRISE_SECTION.highFiveCaption}
              </p>
            </div>

            <button type="button" className="btn-floral-soft" onClick={onReplay}>
              {FINAL_SURPRISE_SECTION.replayLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
