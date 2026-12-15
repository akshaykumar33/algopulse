'use strict';

const fs = require('fs');

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n * m);
    for (let i = 0; i < n * m; i++) {
      a[i] = parseInt(tokens[ptr++], 10);
    }
    let diff = 0;
    const cols = m + 1;
    const pref = new Int32Array((n + 1) * cols);
    for (let i = 0; i < n; i++) {
      const s = tokens[ptr++];
      const rowOff = (i + 1) * cols;
      const prevOff = i * cols;
      let rowSum = 0;
      for (let j = 0; j < m; j++) {
        const sign = s[j] === '0' ? 1 : -1;
        diff += sign * a[i * m + j];
        rowSum += sign;
        pref[rowOff + j + 1] = pref[prevOff + j + 1] + rowSum;
      }
    }
    if (diff === 0) {
      out.push('YES');
      continue;
    }
    let g = 0;
    for (let i = k; i <= n; i++) {
      const r2 = i * cols;
      const r1 = (i - k) * cols;
      for (let j = k; j <= m; j++) {
        let sub = pref[r2 + j] - pref[r1 + j] - pref[r2 + j - k] + pref[r1 + j - k];
        if (sub < 0) sub = -sub;
        if (sub > 0) g = gcd(g, sub);
      }
    }
    if (g !== 0 && Math.abs(diff) % g === 0) out.push('YES');
    else out.push('NO');
  }
  console.log(out.join('\n'));
}

solve();
