import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CAKE_SECTION } from '../data/content';
import { CherryBlossom, PeonyFlower } from './FloralDecorations';

export function CakeSection({ onCelebratePetals }) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [justBlown, setJustBlown] = useState(false);

  const fireCakeConfetti = () => {
    const colors = ['#F45B91', '#F6DDE7', '#E8DDF2', '#8D183D', '#FFD166', '#DDE8D5'];
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.62 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0.15, y: 0.68 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 0.85, y: 0.68 },
        colors,
      });
    }, 240);
  };

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setJustBlown(true);
    fireCakeConfetti();
    if (typeof onCelebratePetals === 'function') {
      onCelebratePetals();
    }
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setJustBlown(false);
  };

  return (
    <section id="cake" className="section-block" aria-label="Interactive Birthday Cake">
      <div className="section-header">
        <h2 className="section-title">{CAKE_SECTION.heading}</h2>
        <p className="section-subtitle">{CAKE_SECTION.instruction}</p>
      </div>

      <div className="glass-card cake-stage">
        <div style={{ position: 'absolute', top: '18px', left: '20px', opacity: 0.85 }}>
          <PeonyFlower size={46} />
        </div>
        <div style={{ position: 'absolute', top: '18px', right: '20px', opacity: 0.85 }}>
          <CherryBlossom size={40} />
        </div>

        <h3
          className="font-heading"
          style={{
            fontSize: 'clamp(1.45rem, 3.2vw, 2rem)',
            color: 'var(--burgundy)',
            margin: '0 0 8px',
          }}
        >
          {CAKE_SECTION.title}
        </h3>

        <span
          style={{
            display: 'inline-block',
            fontSize: '0.8rem',
            fontWeight: 600,
            padding: '5px 14px',
            borderRadius: '999px',
            background: 'rgba(246, 221, 231, 0.78)',
            color: 'var(--burgundy)',
          }}
        >
          {CAKE_SECTION.cakeTag}
        </span>

        {/* Animated Pink Birthday Cake */}
        <div className="cake-visual" aria-label="Pink Birthday Cake with Candles">
          <div className="candles-row">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="candle">
                <div className="candle-wick" />
                {candlesLit ? (
                  <div className="candle-flame" style={{ animationDelay: `${idx * 0.14}s` }} />
                ) : (
                  justBlown && (
                    <div
                      className="candle-smoke"
                      style={{ animationDelay: `${idx * 0.12}s` }}
                    />
                  )
                )}
              </div>
            ))}
          </div>

          <div className="cake-tier-top">
            <div className="cake-icing-drip" />
            <div
              style={{
                position: 'absolute',
                top: '28px',
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'space-evenly',
                fontSize: '0.85rem',
              }}
            >
              <span>🌸</span>
              <span>✨</span>
              <span>🌸</span>
            </div>
          </div>

          <div className="cake-tier-bottom">
            <div className="cake-icing-drip" />
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: 0,
                right: 0,
                textAlign: 'center',
                fontFamily: 'var(--font-script)',
                fontSize: '1.35rem',
                color: '#FFFFFF',
                textShadow: '0 2px 6px rgba(141, 24, 61, 0.35)',
              }}
            >
              Usha 🎂
            </div>
          </div>

          <div className="cake-plate" />
        </div>

        {candlesLit ? (
          <button type="button" className="btn-floral" onClick={handleBlowCandles}>
            <span>{CAKE_SECTION.blowButton}</span>
            <span aria-hidden="true">💨🕯️</span>
          </button>
        ) : (
          <div className="screen-transition" style={{ maxWidth: '580px', margin: '0 auto' }}>
            <div
              style={{
                background: 'linear-gradient(145deg, rgba(255, 245, 239, 0.96), rgba(246, 221, 231, 0.72))',
                border: '1.5px solid rgba(244, 91, 145, 0.35)',
                borderRadius: '22px',
                padding: '22px 20px',
                marginBottom: '18px',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <h4
                className="font-heading"
                style={{
                  fontSize: 'clamp(1.25rem, 2.8vw, 1.65rem)',
                  color: 'var(--burgundy)',
                  margin: '0 0 8px',
                }}
              >
                {CAKE_SECTION.afterBlowTitle}
              </h4>
              <p
                style={{
                  margin: 0,
                  color: 'var(--text-dark)',
                  fontSize: '1.03rem',
                  lineHeight: 1.65,
                }}
              >
                {CAKE_SECTION.afterBlowMessage}
              </p>
            </div>

            <button type="button" className="btn-floral-soft" onClick={handleRelight}>
              {CAKE_SECTION.relightButton}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
