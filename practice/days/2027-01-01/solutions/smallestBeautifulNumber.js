const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAX_S = 4500;
const DELTAS = [3, 8, 15, 24, 35, 48, 63, 80];
const INF = 1e9;
const minLen = new Int32Array(MAX_S + 1);
minLen.fill(INF);
minLen[0] = 0;
for (let s = 1; s <= MAX_S; s++) {
  let best = INF;
  for (let d = 0; d < 8; d++) {
    const prev = s - DELTAS[d];
    if (prev >= 0 && minLen[prev] + 1 < best) {
      best = minLen[prev] + 1;
    }
  }
  minLen[s] = best;
}

const MAX_K = 60;
const reach = new Array(MAX_K + 1);
for (let k = 0; k <= MAX_K; k++) reach[k] = new Uint8Array(MAX_S + 1);
reach[0][0] = 1;
for (let k = 1; k <= MAX_K; k++) {
  const prev = reach[k - 1];
  const cur = reach[k];
  for (let s = 0; s <= MAX_S; s++) {
    if (!prev[s]) continue;
    for (let d = 0; d < 8; d++) {
      const ns = s + DELTAS[d];
      if (ns <= MAX_S) cur[ns] = 1;
    }
  }
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let m0 = Math.floor(Math.sqrt(n));
    while (m0 * m0 < n) m0++;
    if (m0 * m0 === n) {
      print('1'.repeat(n));
      continue;
    }
    const targets = [];
    let bestK = INF;
    for (let m = m0; ; m++) {
      const diff = m * m - n;
      if (diff > MAX_S) break;
      if (minLen[diff] <= n) {
        targets.push(diff);
        if (minLen[diff] < bestK) bestK = minLen[diff];
      }
      if (bestK < INF && diff > bestK * 80) break;
    }
    if (bestK === INF) {
      print('-1');
      continue;
    }
    const validTargets = [];
    for (let i = 0; i < targets.length; i++) {
      const diff = targets[i];
      if (bestK <= MAX_K && reach[bestK][diff]) validTargets.push(diff);
    }
    const suffix = [];
    let remSum = 0;
    let prevD = 2;
    for (let pos = bestK; pos >= 1; pos--) {
      for (let d = prevD; d <= 9; d++) {
        const add = d * d - 1;
        let ok = false;
        const rArr = reach[pos - 1];
        for (let i = 0; i < validTargets.length; i++) {
          const need = validTargets[i] - remSum - add;
          if (need >= 0 && rArr[need]) {
            ok = true;
            break;
          }
        }
        if (ok) {
          suffix.push(d);
          remSum += add;
          prevD = d;
          break;
        }
      }
    }
    print('1'.repeat(n - bestK) + suffix.join(''));
  }
}

solve();
printAll();
