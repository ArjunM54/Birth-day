import React, { useEffect, useState } from 'react';
import { COUNTDOWN_SECTION, SITE_META } from '../data/content';
import { CherryBlossom, SunflowerBadge } from './FloralDecorations';

function getCountdownState(now = new Date()) {
  const { day, month, birthYear } = SITE_META.birthdayDate;
  const targetMonthIndex = month - 1; // December = 11

  const isBirthdayToday =
    now.getMonth() === targetMonthIndex && now.getDate() === day;

  if (isBirthdayToday) {
    return {
      isBirthdayToday: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      turningAge: now.getFullYear() - birthYear,
      targetYear: now.getFullYear(),
    };
  }

  let targetYear = now.getFullYear();
  const thisYearTarget = new Date(targetYear, targetMonthIndex, day, 0, 0, 0, 0);
  if (now > thisYearTarget) {
    targetYear += 1;
  }

  const nextBirthday = new Date(targetYear, targetMonthIndex, day, 0, 0, 0, 0);
  const diffMs = Math.max(0, nextBirthday.getTime() - now.getTime());

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isBirthdayToday: false,
    days,
    hours,
    minutes,
    seconds,
    turningAge: targetYear - birthYear,
    targetYear,
  };
}

export function CountdownSection() {
  const [state, setState] = useState(() => getCountdownState());

  useEffect(() => {
    const timer = setInterval(() => {
      setState(getCountdownState());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section id="countdown" className="section-block" aria-label="Birthday Countdown">
      <div className="section-header">
        <h2 className="section-title">{COUNTDOWN_SECTION.heading}</h2>
        <p className="section-subtitle">{COUNTDOWN_SECTION.subheading}</p>
      </div>

      <div
        className="glass-card-cream"
        style={{
          padding: '34px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', top: '14px', left: '16px', opacity: 0.85 }}>
          <CherryBlossom size={34} />
        </div>
        <div style={{ position: 'absolute', top: '14px', right: '16px', opacity: 0.85 }}>
          <SunflowerBadge size={36} />
        </div>

        <span
          style={{
            display: 'inline-block',
            padding: '6px 16px',
            borderRadius: '999px',
            background: 'var(--soft-green)',
            color: 'var(--burgundy)',
            fontSize: '0.84rem',
            fontWeight: 600,
          }}
        >
          {COUNTDOWN_SECTION.bornLabel}
        </span>

        {state.isBirthdayToday ? (
          <div style={{ padding: '26px 12px 10px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🎂🎉🌸</div>
            <h3
              className="font-heading"
              style={{
                fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)',
                color: 'var(--burgundy)',
                margin: '0 0 10px',
              }}
            >
              {COUNTDOWN_SECTION.birthdayArrivedText}
            </h3>
            <p
              style={{
                margin: 0,
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
              }}
            >
              {COUNTDOWN_SECTION.birthdaySubText}
            </p>
          </div>
        ) : (
          <>
            <div className="countdown-grid">
              <div className="countdown-box">
                <div className="countdown-num">{pad(state.days)}</div>
                <div className="countdown-label">{COUNTDOWN_SECTION.units.days}</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{pad(state.hours)}</div>
                <div className="countdown-label">{COUNTDOWN_SECTION.units.hours}</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{pad(state.minutes)}</div>
                <div className="countdown-label">{COUNTDOWN_SECTION.units.minutes}</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{pad(state.seconds)}</div>
                <div className="countdown-label">{COUNTDOWN_SECTION.units.seconds}</div>
              </div>
            </div>

            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
              December 4, {state.targetYear} · {COUNTDOWN_SECTION.nextYearNote}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
