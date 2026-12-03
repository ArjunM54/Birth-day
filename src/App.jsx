import React, { useEffect, useState } from 'react';
import { SITE_META } from './data/content';
import { FloatingPetals, HangingWisteriaCanopy } from './components/FloralDecorations';
import { SecretLetterScreen } from './components/SecretLetterScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CountdownSection } from './components/CountdownSection';
import { IllustrationsSection } from './components/IllustrationsSection';
import { CakeSection } from './components/CakeSection';
import { FunnyMessagesSection } from './components/FunnyMessagesSection';
import { HeartfeltLetterSection } from './components/HeartfeltLetterSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { MusicPlayer } from './components/MusicPlayer';
import friendsHighFiveImg from './assets/illustrations/friends-high-five.jpg';

const NAV_ITEMS = [
  { id: 'countdown', label: 'Countdown ⏳' },
  { id: 'memories', label: 'Diary ✏️' },
  { id: 'cake', label: 'Cake 🎂' },
  { id: 'roasts', label: 'Roast 😂' },
  { id: 'letter', label: 'Letter ❤️' },
  { id: 'final', label: 'Surprise 🌷' },
];

export default function App() {
  const [stage, setStage] = useState('envelope'); // 'envelope' | 'welcome' | 'world'
  const [petalBurst, setPetalBurst] = useState(false);

  const triggerPetalBurst = () => {
    setPetalBurst(true);
    setTimeout(() => setPetalBurst(false), 6500);
  };

  const handleOpenEnvelope = () => {
    triggerPetalBurst();
    setStage('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContinueToWorld = () => {
    setStage('world');
    setTimeout(() => {
      const el = document.getElementById('countdown');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
  };

  const handleReplay = () => {
    setStage('envelope');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    document.title = SITE_META.title;
  }, []);

  return (
    <>
      <div className="watercolor-canvas" aria-hidden="true" />
      <div className="watercolor-grain" aria-hidden="true" />
      <HangingWisteriaCanopy />
      <FloatingPetals burst={petalBurst} />

      {stage === 'envelope' && (
        <SecretLetterScreen onOpenComplete={handleOpenEnvelope} />
      )}

      {stage !== 'envelope' && (
        <main className="page-shell screen-transition">
          {stage === 'world' && (
            <nav className="top-nav-pill" aria-label="Birthday Sections">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{
                  background: 'transparent',
                  border: 'none',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: 'var(--burgundy)',
                  cursor: 'pointer',
                  padding: '4px 8px',
                }}
              >
                {SITE_META.title}
              </button>

              <div className="nav-links">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="nav-chip"
                    onClick={() => scrollToSection(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </nav>
          )}

          <div
            style={{
              minHeight: stage === 'welcome' ? 'calc(100vh - 140px)' : undefined,
              display: stage === 'welcome' ? 'flex' : 'block',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: '100%' }}>
              <WelcomeScreen
                onContinue={handleContinueToWorld}
                hasContinued={stage === 'world'}
              />
            </div>
          </div>

          {stage === 'world' && (
            <div className="screen-transition">
              <CountdownSection />
              <IllustrationsSection />
              <CakeSection onCelebratePetals={triggerPetalBurst} />
              <FunnyMessagesSection />
              <HeartfeltLetterSection />
              <FinalSurpriseSection
                onCelebratePetals={triggerPetalBurst}
                onReplay={handleReplay}
                highFiveImageSrc={friendsHighFiveImg}
              />

              <footer
                style={{
                  marginTop: '64px',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                  fontSize: '0.88rem',
                  paddingBottom: '28px',
                }}
              >
                <p style={{ margin: '0 0 4px', fontWeight: 600, color: 'var(--burgundy)' }}>
                  {SITE_META.title} · {SITE_META.tagline}
                </p>
                <p style={{ margin: 0 }}>
                  Un best friend kitta irundhu oru chinna birthday gift! 🌸😂
                </p>
              </footer>
            </div>
          )}
        </main>
      )}

      <MusicPlayer />
    </>
  );
}
