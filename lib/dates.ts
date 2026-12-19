/**
 * Calendar math on "YYYY-MM-DD" keys using pure integer arithmetic
 * (Howard Hinnant's civil-date algorithms). Nothing here reads the clock,
 * so it is safe to call during render and prerender. Only `todayKey()`
 * reads the clock, and it must be called from effects or event handlers.
 */

export type DateKey = string;

export function daysFromCivil(y: number, m: number, d: number): number {
  y -= m <= 2 ? 1 : 0;
  const era = Math.floor(y / 400);
  const yoe = y - era * 400;
  const mp = (m + 9) % 12;
  const doy = Math.floor((153 * mp + 2) / 5) + d - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}

export function civilFromDays(z: number): [number, number, number] {
  z += 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor(
    (doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365,
  );
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const m = mp < 10 ? mp + 3 : mp - 9;
  return [yoe + era * 400 + (m <= 2 ? 1 : 0), m, d];
}

const pad = (n: number) => String(n).padStart(2, "0");

export function toKey(days: number): DateKey {
  const [y, m, d] = civilFromDays(days);
  return `${y}-${pad(m)}-${pad(d)}`;
}

export function fromKey(key: DateKey): number {
  const [y, m, d] = key.split("-").map(Number);
  return daysFromCivil(y, m, d);
}

export function addDays(key: DateKey, n: number): DateKey {
  return toKey(fromKey(key) + n);
}

export function diffDays(a: DateKey, b: DateKey): number {
  return fromKey(a) - fromKey(b);
}

/** 0 = Sunday … 6 = Saturday. 1970-01-01 was a Thursday. */
export function weekday(key: DateKey): number {
  return (((fromKey(key) + 4) % 7) + 7) % 7;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function monthShort(key: DateKey): string {
  return MONTHS[Number(key.slice(5, 7)) - 1];
}

export function formatShort(key: DateKey): string {
  return `${monthShort(key)} ${Number(key.slice(8, 10))}`;
}

export function formatLong(key: DateKey): string {
  return `${WEEKDAYS[weekday(key)]}, ${formatShort(key)}`;
}

/** Reads the clock. Call only from effects and event handlers. */
export function todayKey(): DateKey {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
