import test from 'node:test';
import assert from 'node:assert/strict';
import {
  UNLOCK_TIMESTAMP_MS,
  getUnlockCountdown,
  isBirthdayUnlockTimeReached,
  isMobileOrTabletDevice,
  persistEarlyUnlock,
  persistScheduledUnlock,
  readPersistedUnlockState,
  resolveAccessMode,
  verifySecretPassword,
} from '../src/utils/accessControl.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
  };
}

const BEFORE_10AM_IST = Date.parse('2026-12-04T09:59:59+05:30');
const EXACT_10AM_IST = Date.parse('2026-12-04T10:00:00+05:30');
const AFTER_10AM_IST = Date.parse('2026-12-04T10:05:00+05:30');

test('IST unlock timestamp matches 2026-12-04 10:00:00 Asia/Kolkata (04:30:00 UTC)', () => {
  assert.equal(UNLOCK_TIMESTAMP_MS, Date.UTC(2026, 11, 4, 4, 30, 0));
  assert.equal(isBirthdayUnlockTimeReached(BEFORE_10AM_IST), false);
  assert.equal(isBirthdayUnlockTimeReached(EXACT_10AM_IST), true);
  assert.equal(isBirthdayUnlockTimeReached(AFTER_10AM_IST), true);

  const countdown = getUnlockCountdown(Date.parse('2026-12-03T22:00:00+05:30'));
  assert.deepEqual(countdown, {
    reached: false,
    days: 0,
    hours: 12,
    minutes: 0,
    seconds: 0,
  });
});

test('Password validation is case-insensitive, trims spaces, and rejects wrong inputs', () => {
  assert.equal(verifySecretPassword('aprom'), true);
  assert.equal(verifySecretPassword('APROM'), true);
  assert.equal(verifySecretPassword('  ApRoM \n'), true);
  assert.equal(verifySecretPassword('wrong'), false);
  assert.equal(verifySecretPassword(''), false);
  assert.equal(verifySecretPassword('aprom123'), false);
});

test('Device detection blocks phones/tablets/narrow viewports and allows desktop/laptop', () => {
  assert.equal(
    isMobileOrTabletDevice({
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
      viewportWidth: 390,
    }),
    true
  );
  assert.equal(
    isMobileOrTabletDevice({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      platform: 'MacIntel',
      maxTouchPoints: 5,
      viewportWidth: 1024,
    }),
    true
  );
  assert.equal(
    isMobileOrTabletDevice({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      viewportWidth: 800,
    }),
    true
  );
  assert.equal(
    isMobileOrTabletDevice({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      platform: 'Win32',
      maxTouchPoints: 0,
      viewportWidth: 1366,
    }),
    false
  );
});

test('Scenario A: Laptop before 10 AM IST with incorrect password remains password-locked', () => {
  const storage = createMemoryStorage();
  const isRestrictedDevice = isMobileOrTabletDevice({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    viewportWidth: 1366,
  });
  assert.equal(verifySecretPassword('wrongpass'), false);

  const mode = resolveAccessMode({
    isRestrictedDevice,
    nowMs: BEFORE_10AM_IST,
    persisted: readPersistedUnlockState(storage),
  });
  assert.equal(mode, 'password-locked');
});

test('Scenario B & F: Laptop before 10 AM IST with "aprom" unlocks immediately and persists across refresh', () => {
  const storage = createMemoryStorage();
  const isRestrictedDevice = false;

  assert.equal(verifySecretPassword('  ApRoM '), true);
  persistEarlyUnlock(storage);

  // Immediate unlock
  assert.equal(
    resolveAccessMode({
      isRestrictedDevice,
      nowMs: BEFORE_10AM_IST,
      persisted: readPersistedUnlockState(storage),
    }),
    'unlocked-early'
  );

  // Simulated page refresh before 10 AM IST
  assert.equal(
    resolveAccessMode({
      isRestrictedDevice,
      nowMs: BEFORE_10AM_IST + 500,
      persisted: readPersistedUnlockState(storage),
    }),
    'unlocked-early'
  );
});

test('Scenario C & G: Laptop at/after 10 AM IST unlocks automatically and stays unlocked on refresh', () => {
  const storage = createMemoryStorage();
  const isRestrictedDevice = false;

  const modeAt10 = resolveAccessMode({
    isRestrictedDevice,
    nowMs: EXACT_10AM_IST,
    persisted: readPersistedUnlockState(storage),
  });
  assert.equal(modeAt10, 'unlocked-scheduled');
  persistScheduledUnlock(storage);

  // Simulated refresh later
  const modeAfterRefresh = resolveAccessMode({
    isRestrictedDevice,
    nowMs: AFTER_10AM_IST,
    persisted: readPersistedUnlockState(storage),
  });
  assert.equal(modeAfterRefresh, 'unlocked-scheduled');
});

test('Scenario D & E: Mobile/tablet before and after 10 AM IST always shows mobile restriction (even if early-unlocked)', () => {
  const storage = createMemoryStorage();
  persistEarlyUnlock(storage);
  persistScheduledUnlock(storage);

  const mobileRestricted = isMobileOrTabletDevice({
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) Mobile',
    viewportWidth: 412,
  });

  assert.equal(
    resolveAccessMode({
      isRestrictedDevice: mobileRestricted,
      nowMs: BEFORE_10AM_IST,
      persisted: readPersistedUnlockState(storage),
    }),
    'mobile-restricted'
  );

  assert.equal(
    resolveAccessMode({
      isRestrictedDevice: mobileRestricted,
      nowMs: AFTER_10AM_IST,
      persisted: readPersistedUnlockState(storage),
    }),
    'mobile-restricted'
  );
});
