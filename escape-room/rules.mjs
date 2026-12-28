// Pure assessment rules; authoritative scoring must run on the server.
export const DURATION_SECONDS = 35 * 60;
export const REMEDIATION_SECONDS = 7 * 86400;
export const HINT_FACTORS = Object.freeze([1, .9, .75, .5]);
export function scoreTask(max, fraction, hintLevel = 0) {
  if (!Number.isFinite(max) || max < 0 || !Number.isFinite(fraction) || fraction < 0 || fraction > 1 || !Number.isInteger(hintLevel) || hintLevel < 0 || hintLevel > 3) throw new RangeError('Invalid assessment values');
  return Math.floor(max * fraction * HINT_FACTORS[hintLevel] * 100 + 1e-8) / 100;
}
export function recoverPoints(max, original, mastery) {
  if (![max, original, mastery].every(Number.isFinite) || max < 0 || original < 0 || original > max || mastery < 0 || mastery > 1) throw new RangeError('Invalid remediation values');
  return Math.floor((max-original)*.75*mastery*100+1e-8)/100;
}
export function grade(points, max) {
  if (!Number.isFinite(points) || !Number.isFinite(max) || max <= 0 || points < 0 || points > max) throw new RangeError('Invalid score');
  const p=100*points/max;
  return p>=90?1:p>=80?2:p>=65?3:p>=50?4:p>=25?5:6;
}
export function remainingSeconds(deadlineMs, nowMs) {
  return Math.max(0, Math.ceil((deadlineMs-nowMs)/1000));
}
