import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateHumanDesign } from '../src/index.js';

test('calculates a focused Human Design chart', () => {
  const chart = calculateHumanDesign('1973-06-14', 23.25, 1);
  assert.equal(chart.type.name, 'Manifesting Generator');
  assert.equal(chart.profile.numbers, '2/4');
  assert.equal(chart.authority.name, 'Emotional Authority');
  assert.equal(chart.variable.determination.tone, 4);
  assert.equal(chart.variable.environment.tone, 2);
});

// Sun and node longitudes (Design, Personality) from Swiss Ephemeris (true node, apparent positions).
test('Variable: nodes and Design moment match Swiss Ephemeris closely enough for the tones', () => {
  for (const [date, hour, ref] of [
    ['1943-02-11', 4.5, [233.5779, 150.5057, 321.5779, 144.9904]],
    ['1958-11-03', 17.25, [132.7810, 204.9890, 220.7810, 202.1278]],
    ['1971-08-25', 19.5, [63.9389, 317.3222, 151.9389, 314.4175]],
    ['1984-03-30', 0.25, [281.4867, 75.8664, 9.4867, 68.4801]],
    ['1996-07-08', 12, [18.5889, 197.1345, 106.5889, 192.3342]],
    ['2009-12-31', 23.75, [192.4406, 297.0180, 280.4406, 291.0805]],
  ]) {
    const { gates } = calculateHumanDesign(date, hour, 0);
    const ours = [gates.design.sun, gates.design.northNode, gates.personality.sun, gates.personality.northNode];
    ours.forEach((a, i) => {
      const off = Math.abs(((a.longitude - ref[i] + 540) % 360) - 180);
      assert.ok(off < 0.006, `${date} #${i}: ${off.toFixed(4)}° off`);
    });
  }
});
