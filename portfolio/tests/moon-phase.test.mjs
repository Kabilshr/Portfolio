import test from "node:test";
import assert from "node:assert/strict";
import { kathmanduMoon, phaseAngle } from "../components/moon-phase.ts";

// UTC times from https://eclipse.gsfc.nasa.gov/phase/phases2001.html
test("agrees with published lunar phases to within one degree", () => {
  for (const [time, degrees] of [
    ["2026-12-09T00:52Z", 0],
    ["2026-12-17T05:43Z", 90],
    ["2026-12-24T01:28Z", 180],
    ["2026-12-30T18:59Z", 270],
  ]) {
    const error = phaseAngle(Date.parse(time)) - degrees * Math.PI / 180;
    assert.ok(Math.acos(Math.cos(error)) < Math.PI / 180, time);
  }
});

test("updates at midnight in Nepal independently of the browser time zone", () => {
  const midnight = Date.parse("2026-12-24T18:15Z");
  const today = kathmanduMoon(midnight - 1);
  assert.equal(today.nextMidnight, midnight);
  assert.deepEqual(kathmanduMoon(midnight - 86400000), today);
  assert.ok(today.illumination > 0.99);
  assert.ok(kathmanduMoon(midnight).illumination < today.illumination);
  assert.equal(kathmanduMoon(Date.parse("2026-12-17T00:00Z")).waxing, true);
  assert.equal(kathmanduMoon(Date.parse("2026-12-31T00:00Z")).waxing, false);
});
