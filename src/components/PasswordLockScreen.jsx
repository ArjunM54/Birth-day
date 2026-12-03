import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { CherryBlossom, PeonyFlower, SunflowerBadge } from './FloralDecorations';
import { verifySecretPassword } from '../utils/accessControl';

export function PasswordLockScreen({ countdown, onUnlockSuccess }) {
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const pad = (n) => String(n).padStart(2, '0');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (verifySecretPassword(passwordInput)) {
      setErrorMsg('');
      onUnlockSuccess();
    } else {
      setErrorMsg('Wrong password! 😂 Konjam nalla yosichu paaru.');
    }
  };

  return (
    <main
      className="envelope-stage screen-transition"
      aria-label="Birthday Countdown & Secret Unlock Gate"
      style={{ minHeight: '100vh', padding: '80px 20px 60px' }}
    >
      <div
        className="glass-card"
        style={{
          maxWidth: '620px',
          width: '100%',
          padding: '40px 28px 36px',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <div
          className="flower-orbit"
          style={{ top: '-18px', left: '-14px', pointerEvents: 'none' }}
        >
          <PeonyFlower size={54} />
        </div>
        <div
          className="flower-orbit"
          style={{ top: '-16px', right: '-12px', animationDelay: '-1.5s', pointerEvents: 'none' }}
        >
          <SunflowerBadge size={50} />
        </div>
        <div
          className="flower-orbit"
          style={{ bottom: '-14px', left: '18px', animationDelay: '-2.3s', pointerEvents: 'none' }}
        >
          <CherryBlossom size={38} />
        </div>
        <div
          className="flower-orbit"
          style={{ bottom: '-14px', right: '18px', animationDelay: '-0.8s', pointerEvents: 'none' }}
        >
          <CherryBlossom size={38} />
        </div>

        <span
          style={{
            display: 'inline-block',
            padding: '6px 16px',
            borderRadius: '999px',
            background: 'rgba(232, 221, 242, 0.85)',
            border: '1px solid rgba(244, 91, 145, 0.28)',
            color: 'var(--burgundy)',
            fontSize: '0.84rem',
            fontWeight: 600,
            marginBottom: '12px',
          }}
        >
          04 December 2026 · 10:00 AM IST ⏳🌸
        </span>

        {/* Live IST Countdown */}
        <div className="countdown-grid" style={{ margin: '14px 0 24px' }}>
          <div className="countdown-box">
            <div className="countdown-num">{pad(countdown.days)}</div>
            <div className="countdown-label">Naal</div>
          </div>
          <div className="countdown-box">
            <div className="countdown-num">{pad(countdown.hours)}</div>
            <div className="countdown-label">Mani</div>
          </div>
          <div className="countdown-box">
            <div className="countdown-num">{pad(countdown.minutes)}</div>
            <div className="countdown-label">Nimidam</div>
          </div>
          <div className="countdown-box">
            <div className="countdown-num">{pad(countdown.seconds)}</div>
            <div className="countdown-label">Nodi</div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '20px',
            borderTop: '1px dashed rgba(244, 91, 145, 0.35)',
          }}
        >
          <h1
            className="font-heading"
            style={{
              fontSize: 'clamp(1.45rem, 3.4vw, 2rem)',
              color: 'var(--burgundy)',
              margin: '0 0 8px',
            }}
          >
            Konjam seekiram surprise paakanuma? 👀
          </h1>

          <p
            style={{
              margin: '0 0 20px',
              color: 'var(--text-muted)',
              fontSize: '1rem',
            }}
          >
            Unakku oru secret word theriyanum...
          </p>

          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              maxWidth: '360px',
              margin: '0 auto',
            }}
          >
            <div style={{ position: 'relative', width: '100%' }}>
              <Lock
                size={17}
                style={{
                  position: 'absolute',
                  left: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--rose-pink)',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Secret word podu..."
                aria-label="Secret password"
                autoComplete="off"
                style={{
                  width: '100%',
                  padding: '13px 18px 13px 44px',
                  borderRadius: '999px',
                  border: '1.5px solid rgba(244, 91, 145, 0.4)',
                  background: 'rgba(255, 255, 255, 0.92)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.98rem',
                  color: 'var(--text-dark)',
                  outline: 'none',
                  boxShadow: 'inset 0 2px 6px rgba(141, 24, 61, 0.06)',
                }}
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="screen-transition"
                style={{
                  margin: 0,
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  color: 'var(--burgundy)',
                  background: 'rgba(246, 221, 231, 0.85)',
                  padding: '8px 16px',
                  borderRadius: '14px',
                  border: '1px solid rgba(244, 91, 145, 0.35)',
                }}
              >
                {errorMsg}
              </p>
            )}

            <button type="submit" className="btn-floral" style={{ width: '100%' }}>
              Unlock Pannu 🔐
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
