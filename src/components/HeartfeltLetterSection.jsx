import React from 'react';
import { HEARTFELT_LETTER_SECTION } from '../data/content';
import { CherryBlossom, PeonyFlower, SunflowerBadge } from './FloralDecorations';

export function HeartfeltLetterSection() {
  return (
    <section id="letter" className="section-block" aria-label="Heart-Touching Friendship Letter">
      <div className="section-header">
        <h2 className="section-title">{HEARTFELT_LETTER_SECTION.heading}</h2>
        <p className="section-subtitle">{HEARTFELT_LETTER_SECTION.subheading}</p>
      </div>

      <article className="letter-paper">
        <div style={{ position: 'absolute', top: '-16px', left: '-12px', pointerEvents: 'none' }}>
          <PeonyFlower size={52} />
        </div>
        <div style={{ position: 'absolute', top: '-14px', right: '-10px', pointerEvents: 'none' }}>
          <SunflowerBadge size={48} />
        </div>
        <div style={{ position: 'absolute', bottom: '-12px', right: '20px', pointerEvents: 'none' }}>
          <CherryBlossom size={40} />
        </div>

        <div className="letter-body">
          {HEARTFELT_LETTER_SECTION.letterParagraphs.map((para, index) => (
            <p
              key={index}
              style={{
                margin: index === 0 ? '0 0 18px' : '0 0 14px',
                fontWeight: index === 0 || index === HEARTFELT_LETTER_SECTION.letterParagraphs.length - 1 ? 700 : 500,
                color: index === HEARTFELT_LETTER_SECTION.letterParagraphs.length - 1 ? 'var(--burgundy)' : undefined,
              }}
            >
              {para}
            </p>
          ))}

          <div
            style={{
              marginTop: '28px',
              paddingTop: '16px',
              borderTop: '1px dashed rgba(244, 91, 145, 0.38)',
              textAlign: 'right',
            }}
          >
            <p style={{ margin: '0 0 4px', color: 'var(--text-muted)' }}>
              {HEARTFELT_LETTER_SECTION.signOffLine1}
            </p>
            <p style={{ margin: 0, fontWeight: 700, color: 'var(--burgundy)' }}>
              {HEARTFELT_LETTER_SECTION.signOffLine2}
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
