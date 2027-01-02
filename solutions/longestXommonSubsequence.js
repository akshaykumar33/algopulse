const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(input[ptr++], 10);
const readBigInt = () => BigInt(input[ptr++]);

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const n = readInt();
  const hi = new Int32Array(n);
  const lo = new Int32Array(n);
  const MASK = (1n << 30n) - 1n;
  for (let i = 0; i < n; i++) {
    const v = readBigInt();
    hi[i] = Number(v >> 30n);
    lo[i] = Number(v & MASK);
  }
  if (n <= 2) {
    console.log(n);
    return;
  }

  const dp = new Int16Array(n * n);
  const lIdx = new Int32Array(n);
  const rIdx = new Int32Array(n);
  const lHi = new Int32Array(n);
  const lLo = new Int32Array(n);
  const rHi = new Int32Array(n);
  const rLo = new Int32Array(n);
  let ans = 2;

  for (let i = 0; i < n; i++) {
    const aiHi = hi[i];
    const aiLo = lo[i];
    const lLen = i;
    const rLen = n - 1 - i;

    for (let k = 0; k < lLen; k++) {
      lIdx[k] = k;
      lHi[k] = hi[k] ^ aiHi;
      lLo[k] = lo[k] ^ aiLo;
    }
    const lView = lIdx.subarray(0, lLen);
    if (lLen > 1) {
      lView.sort((a, b) => {
        const d = lHi[a] - lHi[b];
        return d !== 0 ? d : lLo[a] - lLo[b];
      });
    }

    for (let j = i + 1; j < n; j++) {
      const idx = j - i - 1;
      rIdx[idx] = j;
      rHi[idx] = aiHi ^ hi[j];
      rLo[idx] = aiLo ^ lo[j];
    }
    const rView = rIdx.subarray(0, rLen);
    if (rLen > 1) {
      rView.sort((a, b) => {
        const ia = a - i - 1;
        const ib = b - i - 1;
        const d = rHi[ia] - rHi[ib];
        return d !== 0 ? d : rLo[ia] - rLo[ib];
      });
    }

    let p = 0;
    let best = 1;
    const base = i * n;
    for (let q = 0; q < rLen; q++) {
      const j = rView[q];
      const rj = j - i - 1;
      const qHi = rHi[rj];
      const qLo = rLo[rj];
      while (p < lLen) {
        const k = lView[p];
        const pHi = lHi[k];
        if (pHi > qHi || (pHi === qHi && lLo[k] > qLo)) break;
        const v = dp[k * n + i];
        if (v > best) best = v;
        p++;
      }
      const cur = best + 1;
      dp[base + j] = cur;
      if (cur > ans) ans = cur;
    }
  }

  console.log(ans);
}

solve();
