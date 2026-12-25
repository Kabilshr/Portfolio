import test from "node:test";
import assert from "node:assert/strict";
import { skyConditions } from "../components/sky-weather.ts";

const sample = (weather_code, cloud_cover, precipitation = 0) =>
  skyConditions({ weather_code, cloud_cover, precipitation });

test("day and night share Kathmandu's reported sky cover", () => {
  assert.deepEqual(sample(0, 6), { cover: 0.06, rain: 0, fog: false });
  assert.equal(sample(2, 57).cover, 0.57);
  assert.equal(sample(3, 100).cover, 1);
  assert.equal(sample(45, 50).fog, true);
});

test("drizzle, showers and measurable rain affect the scene", () => {
  assert.ok(sample(51, 85).rain > 0);
  assert.ok(sample(81, 78, 0.4).rain > sample(51, 85).rain);
  assert.ok(sample(2, 50, 0.2).rain > 0);
  assert.equal(sample(95, 100, 4).rain, 1);
  assert.throws(() => sample(0, undefined));
});
