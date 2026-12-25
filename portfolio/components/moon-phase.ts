const DAY = 86_400_000;
const NEPAL_OFFSET = 345 * 60_000; // UTC+05:45, no daylight saving
const J2000 = Date.UTC(2000, 0, 1, 12);
const RAD = Math.PI / 180;

// Approximate elongation, using the main periodic terms of Meeus,
// Astronomical Algorithms, ch. 48. Zero is new moon, π is full.
export function phaseAngle(time: number) {
  const days = (time - J2000) / DAY;
  const d = (297.8502 + 12.19074912 * days) * RAD;
  const sun = (357.5291 + 0.98560028 * days) * RAD;
  const moon = (134.9634 + 13.06499295 * days) * RAD;
  const correction =
    6.289 * Math.sin(moon) - 2.1 * Math.sin(sun) +
    1.274 * Math.sin(2 * d - moon) + 0.658 * Math.sin(2 * d) +
    0.214 * Math.sin(2 * moon) + 0.11 * Math.sin(d);

  return d + correction * RAD;
}

// Sample local noon so each calendar day has one representative phase.
export function kathmanduMoon(now: number) {
  const midnight = Math.floor((now + NEPAL_OFFSET) / DAY) * DAY - NEPAL_OFFSET;
  const angle = phaseAngle(midnight + DAY / 2);
  return {
    illumination: (1 - Math.cos(angle)) / 2,
    waxing: Math.sin(angle) >= 0,
    nextMidnight: midnight + DAY,
  };
}
