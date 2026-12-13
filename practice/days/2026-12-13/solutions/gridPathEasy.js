const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function readInt() {
  return parseInt(tokens[ptr++], 10);
}

const output = [];

function solve() {
  if (ptr >= tokens.length) return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    readInt();
    const s1 = tokens[ptr++];
    const s2 = tokens[ptr++];
    const ones1 = [];
    for (let i = 0; i < n; i++) {
      if (s1[i] === '1') ones1.push(i);
    }
    const c1 = ones1.length;
    const pref1 = new Float64Array(c1 + 1);
    for (let k = 1; k <= c1; k++) {
      pref1[k] = pref1[k - 1] + (ones1[k - 1] - (k - 1));
    }
    const ones2 = [];
    for (let i = n - 1; i >= 0; i--) {
      if (s2[i] === '1') ones2.push(i);
    }
    const c2 = ones2.length;
    const pref2 = new Float64Array(c2 + 1);
    for (let m = 1; m <= c2; m++) {
      pref2[m] = pref2[m - 1] + ((n - m) - ones2[m - 1]);
    }
    const lo = Math.max(1, n + 1 - c2);
    const hi = Math.min(n, c1);
    if (lo > hi) {
      output.push(-1);
    } else {
      let best = Infinity;
      for (let k = lo; k <= hi; k++) {
        const cost = pref1[k] + pref2[n - k + 1];
        if (cost < best) best = cost;
      }
      output.push(best);
    }
  }
}

solve();
console.log(output.join('\n'));
