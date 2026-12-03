import React, { useEffect, useState } from 'react';
import { FloatingPetals, HangingWisteriaCanopy } from './FloralDecorations';
import { MobileRestrictionScreen } from './MobileRestrictionScreen';
import { PasswordLockScreen } from './PasswordLockScreen';
import {
  getUnlockCountdown,
  isBirthdayUnlockTimeReached,
  isMobileOrTabletDevice,
  persistEarlyUnlock,
  persistScheduledUnlock,
  readPersistedUnlockState,
  resolveAccessMode,
} from '../utils/accessControl';

export function AccessGate({ children }) {
  const [isRestrictedDevice, setIsRestrictedDevice] = useState(() =>
    isMobileOrTabletDevice()
  );
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [persisted, setPersisted] = useState(() => readPersistedUnlockState());
  const [bannerDismissed, setBannerDismissed] = useState(false);

  // Sync device check on viewport resize / orientation changes
  useEffect(() => {
    const handleResize = () => {
      setIsRestrictedDevice(isMobileOrTabletDevice());
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  // Persist scheduled unlock automatically once 04 Dec 2026 10:00 AM IST is reached
  useEffect(() => {
    if (isBirthdayUnlockTimeReached(nowMs) && !persisted.scheduledUnlocked) {
      persistScheduledUnlock();
      setPersisted((prev) => ({ ...prev, scheduledUnlocked: true }));
    }
  }, [nowMs, persisted.scheduledUnlocked]);

  // Live 1-second timer while locked or awaiting scheduled birthday unlock
  useEffect(() => {
    if (persisted.scheduledUnlocked) return undefined;

    const timer = setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (isBirthdayUnlockTimeReached(current)) {
        persistScheduledUnlock();
        setPersisted((prev) => ({ ...prev, scheduledUnlocked: true }));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [persisted.scheduledUnlocked]);

  const accessMode = resolveAccessMode({
    isRestrictedDevice,
    nowMs,
    persisted,
  });

  const handleEarlyUnlock = () => {
    persistEarlyUnlock();
    setPersisted((prev) => ({ ...prev, earlyUnlocked: true }));
  };

  // Priority 1: Mobile / Tablet Restriction (no password, no countdown, no birthday content)
  if (accessMode === 'mobile-restricted') {
    return (
      <>
        <div className="watercolor-canvas" aria-hidden="true" />
        <div className="watercolor-grain" aria-hidden="true" />
        <HangingWisteriaCanopy />
        <FloatingPetals />
        <MobileRestrictionScreen />
      </>
    );
  }

  // Priority 3: Before 10:00 AM IST & not yet unlocked -> Countdown + Secret Password Gate
  if (accessMode === 'password-locked') {
    const countdown = getUnlockCountdown(nowMs);
    return (
      <>
        <div className="watercolor-canvas" aria-hidden="true" />
        <div className="watercolor-grain" aria-hidden="true" />
        <HangingWisteriaCanopy />
        <FloatingPetals />
        <PasswordLockScreen
          countdown={countdown}
          onUnlockSuccess={handleEarlyUnlock}
        />
      </>
    );
  }

  // Priority 2 & 4: Unlocked (either scheduled time >= 10:00 AM IST or persisted early unlock)
  return (
    <>
      {accessMode === 'unlocked-scheduled' && !bannerDismissed && (
        <div
          role="status"
          className="screen-transition"
          style={{
            position: 'relative',
            zIndex: 40,
            maxWidth: '640px',
            margin: '16px auto 0',
            padding: '0 16px',
          }}
        >
          <div
            className="glass-card"
            style={{
              padding: '12px 20px',
              borderRadius: '999px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              background:
                'linear-gradient(135deg, rgba(255, 245, 239, 0.94), rgba(246, 221, 231, 0.9))',
              border: '1.5px solid rgba(244, 91, 145, 0.4)',
            }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: '0.94rem',
                color: 'var(--burgundy)',
                textAlign: 'center',
                flex: 1,
              }}
            >
              Finally! Un birthday surprise time vandhuduchu! ❤️
            </span>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Close banner"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--burgundy)',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.9rem',
                padding: '2px 6px',
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}
      {children}
    </>
  );
}
