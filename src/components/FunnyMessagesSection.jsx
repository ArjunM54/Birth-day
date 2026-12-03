import React, { useState } from 'react';
import { FUNNY_MESSAGES_SECTION } from '../data/content';

export function FunnyMessagesSection() {
  const [revealedIds, setRevealedIds] = useState([]);

  const toggleCard = (id) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="roasts" className="section-block" aria-label="Funny Best Friend Messages">
      <div className="section-header">
        <h2 className="section-title">{FUNNY_MESSAGES_SECTION.heading}</h2>
        <p className="section-subtitle">{FUNNY_MESSAGES_SECTION.subheading}</p>
      </div>

      <div className="funny-grid">
        {FUNNY_MESSAGES_SECTION.cards.map((card) => {
          const isOpen = revealedIds.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => toggleCard(card.id)}
              className={`funny-card ${isOpen ? 'is-revealed' : ''}`}
              aria-expanded={isOpen}
            >
              <div
                style={{
                  fontSize: '2.1rem',
                  marginBottom: '10px',
                  transition: 'transform 0.3s ease',
                  transform: isOpen ? 'scale(1.15) rotate(6deg)' : 'scale(1)',
                }}
                aria-hidden="true"
              >
                {card.emoji}
              </div>

              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: isOpen ? 'var(--rose-pink)' : 'var(--burgundy)',
                  background: 'rgba(255, 255, 255, 0.82)',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  marginBottom: '12px',
                }}
              >
                {isOpen ? FUNNY_MESSAGES_SECTION.revealedBadge : card.frontLabel}
              </span>

              {isOpen ? (
                <p
                  className="screen-transition"
                  style={{
                    margin: 0,
                    fontSize: '1rem',
                    fontWeight: 500,
                    lineHeight: 1.6,
                    color: 'var(--text-dark)',
                  }}
                >
                  {card.message}
                </p>
              ) : (
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                  }}
                >
                  {FUNNY_MESSAGES_SECTION.tapPrompt}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
