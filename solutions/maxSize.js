const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const q = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) a[i] = parseInt(tokens[ptr++], 10);

  const qy = new Int32Array(q);
  const head = new Int32Array(n + 1);
  head.fill(-1);
  const nxt = new Int32Array(q);
  for (let i = 0; i < q; i++) {
    const x = parseInt(tokens[ptr++], 10);
    qy[i] = parseInt(tokens[ptr++], 10);
    nxt[i] = head[x];
    head[x] = i;
  }

  const bitCnt = new Int32Array(n + 1);
  const bitSum = new Float64Array(n + 1);
  const freq = new Int32Array(n + 1);
  let maxBit = 1;
  while ((maxBit << 1) <= n) maxBit <<= 1;

  const ans = new Int32Array(q);
  for (let x = 1; x <= n; x++) {
    const v = a[x];
    freq[v]++;
    for (let idx = v; idx <= n; idx += idx & -idx) {
      bitCnt[idx]++;
      bitSum[idx] += v;
    }

    for (let qi = head[x]; qi !== -1; qi = nxt[qi]) {
      const y = qy[qi];
      let idx = 0;
      let curSum = 0;
      let curCnt = 0;
      for (let bit = maxBit; bit > 0; bit >>= 1) {
        const cand = idx + bit;
        if (cand <= n && curSum + bitSum[cand] <= y) {
          idx = cand;
          curSum += bitSum[cand];
          curCnt += bitCnt[cand];
        }
      }
      if (idx < n) {
        const val = idx + 1;
        const take = Math.floor((y - curSum) / val);
        const avail = freq[val];
        curCnt += take < avail ? take : avail;
      }
      ans[qi] = curCnt;
    }
  }

  console.log(ans.join('\n'));
}

solve();
