const q1 = require('../contests/leetcode/2026-12-19/sumOfSubarrayExtremumRatiosI.js');
const q2 = require('../contests/leetcode/2026-12-19/countSubarraysWithExactlyTwoEqualEndpoints.js');
const q3 = require('../contests/leetcode/2026-12-19/maximumScoreWithSwitchingAndDecayPenaltiesI.js');
const q4 = require('../contests/leetcode/2026-12-19/sumOfSubarrayExtremumRatiosII.js');

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function q2Brute(nums) {
  let ans = 0;
  for (let l = 0; l < nums.length; l++) {
    let cnt = 0;
    for (let r = l; r < nums.length; r++) {
      if (nums[r] === nums[l]) cnt++;
      if (r > l && nums[r] === nums[l] && cnt === 2) ans++;
    }
  }
  return ans;
}

function q3Brute(events, t, decay) {
  const n = events.length;
  let best = -Infinity;
  function dfs(i, prev, streak, sum) {
    if (i === n) {
      if (sum > best) best = sum;
      return;
    }
    for (let s = 0; s < 3; s++) {
      if (prev === -1) {
        dfs(i + 1, s, 1, sum + events[i][s]);
      } else if (s === prev) {
        dfs(i + 1, s, streak + 1, sum + events[i][s] - decay[s] * streak);
      } else {
        dfs(i + 1, s, 1, sum + events[i][s] - t[prev][s]);
      }
    }
  }
  dfs(0, -1, 0, 0);
  return best;
}

for (let t = 0; t < 2000; t++) {
  const n = 1 + (Math.random() * 25 | 0);
  const mx = 1 + (Math.random() * 10 | 0);
  const arr = Array.from({ length: n }, () => 1 + (Math.random() * mx | 0));
  const a = q2(arr);
  const b = q2Brute(arr);
  assert(a === b, `Q2 mismatch on [${arr}]: got ${a}, expected ${b}`);
}
console.log('Q2 stress: 2000 random cases PASS');

for (let t = 0; t < 500; t++) {
  const n = 1 + (Math.random() * 8 | 0);
  const events = Array.from({ length: n }, () => [
    (Math.random() * 21 | 0) - 10,
    (Math.random() * 21 | 0) - 10,
    (Math.random() * 21 | 0) - 10
  ]);
  const tc = [
    [0, Math.random() * 10 | 0, Math.random() * 10 | 0],
    [Math.random() * 10 | 0, 0, Math.random() * 10 | 0],
    [Math.random() * 10 | 0, Math.random() * 10 | 0, 0]
  ];
  const decay = [Math.random() * 5 | 0, Math.random() * 5 | 0, Math.random() * 5 | 0];
  const a = q3(events, tc, decay);
  const b = q3Brute(events, tc, decay);
  assert(a === b, `Q3 mismatch: got ${a}, expected ${b}`);
}
console.log('Q3 stress: 500 random cases PASS');

const edgeArrays = [
  [1],
  [5],
  [1, 1],
  [1, 100],
  [100, 1],
  [5, 5, 5, 5, 5],
  [1, 50000, 1, 50000, 1, 50000],
  Array.from({ length: 100 }, (_, i) => i + 1),
  Array.from({ length: 100 }, (_, i) => 100 - i),
  Array.from({ length: 100 }, (_, i) => (i % 2 === 0 ? 1 : 50000))
];
for (const arr of edgeArrays) {
  const a = q1(arr);
  const b = q4(arr);
  const relErr = Math.abs(a - b) / Math.max(1, Math.abs(a));
  assert(relErr < 1e-10, `Q4 edge mismatch: got ${b}, expected ${a}, relErr ${relErr}`);
}
for (let t = 0; t < 2000; t++) {
  const n = 1 + (Math.random() * 40 | 0);
  const mx = t % 3 === 0 ? 50000 : 1 + (Math.random() * 100 | 0);
  const arr = Array.from({ length: n }, () => 1 + (Math.random() * mx | 0));
  const a = q1(arr);
  const b = q4(arr);
  const relErr = Math.abs(a - b) / Math.max(1, Math.abs(a));
  assert(relErr < 1e-9, `Q4 mismatch on [${arr}]: got ${b}, expected ${a}, relErr ${relErr}`);
}
console.log('Q1 vs Q4 stress: 2000 random + 10 edge cases PASS');

const q3MaxEvents = Array.from({ length: 1000 }, () => [100000, 50000, -100000]);
const q3MaxTC = [[0, 1e9, 1e9], [1e9, 0, 1e9], [1e9, 1e9, 0]];
const q3MaxDecay = [1e9, 1e9, 1e9];
let t0 = performance.now();
const q3Res = q3(q3MaxEvents, q3MaxTC, q3MaxDecay);
console.log(`Q3 worst-case (n=1000): ${(performance.now() - t0).toFixed(2)} ms (res=${q3Res})`);

const q4MaxAlt = Array.from({ length: 50000 }, (_, i) => (i % 2 === 0 ? 1 : 50000));
t0 = performance.now();
const q4ResAlt = q4(q4MaxAlt);
console.log(`Q4 worst-case alternating (n=50000): ${(performance.now() - t0).toFixed(2)} ms (res=${q4ResAlt.toFixed(5)})`);

const q4MaxRand = Array.from({ length: 50000 }, () => 1 + (Math.random() * 50000 | 0));
t0 = performance.now();
const q4ResRand = q4(q4MaxRand);
console.log(`Q4 worst-case random (n=50000): ${(performance.now() - t0).toFixed(2)} ms (res=${q4ResRand.toFixed(5)})`);

const q4MaxInc = Array.from({ length: 50000 }, (_, i) => i + 1);
t0 = performance.now();
const q4ResInc = q4(q4MaxInc);
console.log(`Q4 worst-case increasing (n=50000): ${(performance.now() - t0).toFixed(2)} ms (res=${q4ResInc.toFixed(5)})`);
