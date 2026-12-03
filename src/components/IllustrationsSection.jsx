import React from 'react';
import { ILLUSTRATIONS_SECTION } from '../data/content';
import friendsSittingImg from '../assets/illustrations/friends-sitting-laughing.jpg';
import friendsGardenImg from '../assets/illustrations/friends-flower-garden.jpg';
import {
  BoyTeasingSketch,
  FunnyIncidentSketch,
  PeacefulSunsetSketch,
} from './FriendshipSketches';

const ARTWORK_MAP = {
  'sitting-laughing': {
    type: 'img',
    src: friendsSittingImg,
    alt: 'A boy and girl best friends sitting on a garden bench laughing together',
  },
  'boy-teasing': {
    type: 'svg',
    component: BoyTeasingSketch,
  },
  'flower-garden': {
    type: 'img',
    src: friendsGardenImg,
    alt: 'Boy and girl best friends walking in a blooming wisteria and sunflower garden',
  },
  'funny-incident': {
    type: 'svg',
    component: FunnyIncidentSketch,
  },
  'peaceful-sunset': {
    type: 'svg',
    component: PeacefulSunsetSketch,
  },
};

export function IllustrationsSection() {
  return (
    <section id="memories" className="section-block" aria-label="Friendship Diary Illustrations">
      <div className="section-header">
        <h2 className="section-title">{ILLUSTRATIONS_SECTION.heading}</h2>
        <p className="section-subtitle">{ILLUSTRATIONS_SECTION.subheading}</p>
      </div>

      <div className="diary-grid">
        {ILLUSTRATIONS_SECTION.cards.map((card) => {
          const art = ARTWORK_MAP[card.id];
          const SvgComponent = art?.type === 'svg' ? art.component : null;

          return (
            <article key={card.id} className="glass-card diary-card">
              <div className="diary-frame">
                <span className="diary-tag">{card.tag}</span>
                {art?.type === 'img' ? (
                  <img src={art.src} alt={art.alt} loading="lazy" />
                ) : (
                  SvgComponent && <SvgComponent />
                )}
              </div>

              <div style={{ padding: '16px 6px 4px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3
                  className="font-heading"
                  style={{
                    margin: '0 0 8px',
                    fontSize: '1.18rem',
                    color: 'var(--burgundy)',
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    color: 'var(--text-muted)',
                  }}
                >
                  {card.caption}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
