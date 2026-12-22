const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const n = parseInt(data[ptr++], 10);
  const a = new Int32Array(n + 1);
  let maxA = 2;
  for (let i = 1; i <= n; i++) {
    const v = parseInt(data[ptr++], 10);
    a[i] = v;
    if (v > maxA) maxA = v;
  }
  const q = parseInt(data[ptr++], 10);
  const ql = new Int32Array(q);
  const qr = new Int32Array(q);
  const qx = new Int32Array(q);
  const qy = new Int32Array(q);
  let maxY = maxA;
  for (let i = 0; i < q; i++) {
    ql[i] = parseInt(data[ptr++], 10);
    qr[i] = parseInt(data[ptr++], 10);
    qx[i] = parseInt(data[ptr++], 10);
    const y = parseInt(data[ptr++], 10);
    qy[i] = y;
    if (y > maxY) maxY = y;
  }
  const spf = new Int32Array(maxA + 1);
  for (let i = 2; i <= maxA; i += 2) spf[i] = 2;
  for (let i = 3; i <= maxA; i += 2) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i <= maxA / i) {
        for (let j = i * i; j <= maxA; j += i * 2) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }
  const primeId = new Int32Array(maxA + 1);
  let pCount = 0;
  for (let i = 2; i <= maxA; i++) {
    if (spf[i] === i) {
      pCount++;
      primeId[i] = pCount;
    }
  }
  const prefPrime = new Int32Array(maxA + 1);
  for (let i = 1; i <= maxA; i++) prefPrime[i] = prefPrime[i - 1] + (spf[i] === i ? 1 : 0);

  const head = new Int32Array(n + 1).fill(-1);
  const evNext = new Int32Array(2 * q);
  const evQid = new Int32Array(2 * q);
  const evSign = new Int8Array(2 * q);
  const evPl = new Int32Array(2 * q);
  const evPr = new Int32Array(2 * q);
  let evCnt = 0;
  for (let i = 0; i < q; i++) {
    let x = qx[i];
    let y = qy[i];
    if (x > maxA) continue;
    if (y > maxA) y = maxA;
    if (x > y) continue;
    const pl = prefPrime[x - 1] + 1;
    const pr = prefPrime[y];
    if (pl > pr) continue;
    evQid[evCnt] = i;
    evSign[evCnt] = 1;
    evPl[evCnt] = pl;
    evPr[evCnt] = pr;
    evNext[evCnt] = head[qr[i]];
    head[qr[i]] = evCnt++;
    if (ql[i] > 1) {
      evQid[evCnt] = i;
      evSign[evCnt] = -1;
      evPl[evCnt] = pl;
      evPr[evCnt] = pr;
      evNext[evCnt] = head[ql[i] - 1];
      head[ql[i] - 1] = evCnt++;
    }
  }

  const bit = new Int32Array(pCount + 2);
  const ans = new Int32Array(q);
  for (let i = 1; i <= n; i++) {
    let v = a[i];
    while (v > 1) {
      const p = spf[v];
      let c = 0;
      while (v % p === 0) {
        v = (v / p) | 0;
        c++;
      }
      for (let idx = primeId[p]; idx <= pCount; idx += idx & -idx) bit[idx] += c;
    }
    for (let e = head[i]; e !== -1; e = evNext[e]) {
      let sum = 0;
      for (let idx = evPr[e]; idx > 0; idx -= idx & -idx) sum += bit[idx];
      for (let idx = evPl[e] - 1; idx > 0; idx -= idx & -idx) sum -= bit[idx];
      ans[evQid[e]] += evSign[e] * sum;
    }
  }
  const out = new Array(q);
  for (let i = 0; i < q; i++) out[i] = ans[i];
  console.log(out.join('\n'));
}

solve();
