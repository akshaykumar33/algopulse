'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  const n = s.length;
  const arr = new Uint8Array(2 * n);
  const buckets = Array.from({ length: 26 }, () => []);
  for (let i = 0; i < n; i++) {
    const code = s.charCodeAt(i) - 97;
    arr[i] = code;
    arr[i + n] = code;
    buckets[code].push(i);
  }
  const freq = new Int32Array(26);
  let wins = 0;
  for (let c = 0; c < 26; c++) {
    const pos = buckets[c];
    const m = pos.length;
    if (m === 0) continue;
    if (m === 1) {
      wins += 1;
      continue;
    }
    let best = 0;
    for (let d = 1; d < n; d++) {
      freq.fill(0);
      for (let i = 0; i < m; i++) {
        freq[arr[pos[i] + d]]++;
      }
      let uniq = 0;
      for (let i = 0; i < m; i++) {
        if (freq[arr[pos[i] + d]] === 1) uniq++;
      }
      if (uniq > best) best = uniq;
    }
    wins += best;
  }
  process.stdout.write((wins / n).toFixed(15) + '\n');
}

solve();
