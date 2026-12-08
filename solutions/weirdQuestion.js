const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function addBit(bit, idx, v, n) {
  for (; idx <= n; idx += idx & -idx) bit[idx] += v;
}

function qBit(bit, idx) {
  let s = 0;
  for (; idx > 0; idx -= idx & -idx) s += bit[idx];
  return s;
}

function solve() {
  if (!toks[0]) return;
  const freq = new Int32Array(1000001);
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const vals = [];
    for (let i = 0; i < n; i++) {
      const v = parseInt(toks[ptr++], 10);
      if (freq[v] === 0) vals.push(v);
      freq[v]++;
    }
    const items = [];
    for (let i = 0; i < vals.length; i++) {
      const v = vals[i];
      items.push([v, freq[v]]);
      freq[v] = 0;
    }
    const byFreq = items.slice().sort((a, b) => b[1] - a[1]);
    const byVal = items.slice().sort((a, b) => b[0] - a[0]);
    const bit = new Int32Array(n + 1);
    let j = 0;
    let ans = 0;
    for (let i = 0; i < byVal.length; i++) {
      const a = byVal[i][0];
      const fa = byVal[i][1];
      while (j < byFreq.length && byFreq[j][1] >= a) {
        if (byFreq[j][0] <= n) addBit(bit, byFreq[j][0], 1, n);
        j++;
      }
      const lim = fa < n ? fa : n;
      ans += qBit(bit, lim);
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
