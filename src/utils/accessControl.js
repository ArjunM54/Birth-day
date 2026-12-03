// Separate access-control, timezone (Asia/Kolkata), persistence, and device-detection utilities.
// Keeps gating logic isolated from existing birthday components.

export const UNLOCK_TIMEZONE = 'Asia/Kolkata';
// 04 December 2026, 10:00:00 AM IST (UTC+05:30) -> 2026-12-04T04:30:00Z
export const UNLOCK_TIMESTAMP_MS = Date.parse('2026-12-04T10:00:00+05:30');

export const STORAGE_KEYS = {
  earlyUnlock: 'usha_bday_early_unlocked_v1',
  scheduledUnlock: 'usha_bday_scheduled_unlocked_v1',
};

const SECRET_PASS_B64 = 'YXByb20=';

/**
 * Formats a Date into Asia/Kolkata components cleanly without relying on local OS timezone.
 */
export function getKolkataNowParts(nowMs = Date.now()) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: UNLOCK_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(new Date(nowMs));
  const map = {};
  for (const p of parts) {
    if (p.type !== 'literal') {
      map[p.type] = Number(p.value);
    }
  }
  return map;
}

/**
 * Returns true when current real time is on or after 04 December 2026, 10:00 AM IST.
 */
export function isBirthdayUnlockTimeReached(nowMs = Date.now()) {
  return nowMs >= UNLOCK_TIMESTAMP_MS;
}

/**
 * Computes flicker-free countdown remaining until 04 Dec 2026 10:00 AM IST.
 */
export function getUnlockCountdown(nowMs = Date.now()) {
  const diffMs = Math.max(0, UNLOCK_TIMESTAMP_MS - nowMs);
  const reached = diffMs === 0;

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    reached,
    days,
    hours,
    minutes,
    seconds,
  };
}

/**
 * Case-insensitive, whitespace-trimmed check against the secret word.
 */
export function verifySecretPassword(input) {
  if (typeof input !== 'string') return false;
  const normalized = input.trim().toLowerCase();
  const expected = atob(SECRET_PASS_B64);
  return normalized === expected;
}

/**
 * Read persisted unlock flags safely from localStorage.
 */
export function readPersistedUnlockState(storage = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storage) {
    return { earlyUnlocked: false, scheduledUnlocked: false };
  }
  try {
    return {
      earlyUnlocked: storage.getItem(STORAGE_KEYS.earlyUnlock) === 'true',
      scheduledUnlocked: storage.getItem(STORAGE_KEYS.scheduledUnlock) === 'true',
    };
  } catch {
    return { earlyUnlocked: false, scheduledUnlocked: false };
  }
}

export function persistEarlyUnlock(storage = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEYS.earlyUnlock, 'true');
  } catch {
    // ignore storage quota/privacy mode errors
  }
}

export function persistScheduledUnlock(storage = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEYS.scheduledUnlock, 'true');
  } catch {
    // ignore storage quota/privacy mode errors
  }
}

/**
 * Responsive + UA device check: restricts mobile phones and tablets, allows laptop/desktop.
 */
export function isMobileOrTabletDevice({
  userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '',
  platform = typeof navigator !== 'undefined' ? navigator.platform : '',
  maxTouchPoints = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0,
  userAgentDataMobile = typeof navigator !== 'undefined' ? navigator.userAgentData?.mobile : false,
  viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1280,
} = {}) {
  if (userAgentDataMobile === true) {
    return true;
  }

  const uaMobileOrTablet =
    /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile|tablet|playbook|silk|kindle/i.test(
      userAgent
    );

  // iPadOS often reports MacIntel with touch points > 1
  const isIpadDesktopMode = platform === 'MacIntel' && maxTouchPoints > 1;

  // Sensible viewport fallback for phones & tablets
  const isNarrowMobileViewport = typeof viewportWidth === 'number' && viewportWidth < 900;

  return uaMobileOrTablet || isIpadDesktopMode || isNarrowMobileViewport;
}

/**
 * Pure decision resolver following the exact 4-step priority order:
 * 1. Device Check (mobile/tablet -> 'mobile-restricted')
 * 2. Birthday Time Check (>= 04 Dec 2026 10:00 AM IST -> 'unlocked-scheduled')
 * 3. Persistence Check (already early or scheduled unlocked -> 'unlocked-persisted' / 'unlocked-scheduled')
 * 4. Otherwise -> 'password-locked'
 */
export function resolveAccessMode({ isRestrictedDevice, nowMs = Date.now(), persisted }) {
  if (isRestrictedDevice) {
    return 'mobile-restricted';
  }

  if (isBirthdayUnlockTimeReached(nowMs) || persisted?.scheduledUnlocked) {
    return 'unlocked-scheduled';
  }

  if (persisted?.earlyUnlocked) {
    return 'unlocked-early';
  }

  return 'password-locked';
}
