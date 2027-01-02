const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < len && buf[pos] > 32) {
    res = res * 10 + (buf[pos++] - 48);
  }
  return res;
}

function solve() {
  const n = nextInt();
  const k = nextInt();
  const pref = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + nextInt();
  }

  const maxCap = Math.min(k * 2 + 10, n * 2 + 10);
  const hSum = new Float64Array(maxCap + 5);
  const hL = new Int32Array(maxCap + 5);
  const hR = new Int32Array(maxCap + 5);
  let hSize = 0;

  function push(s, l, r) {
    let i = hSize++;
    hSum[i] = s;
    hL[i] = l;
    hR[i] = r;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (hSum[p] >= hSum[i]) break;
      let t = hSum[p]; hSum[p] = hSum[i]; hSum[i] = t;
      t = hL[p]; hL[p] = hL[i]; hL[i] = t;
      t = hR[p]; hR[p] = hR[i]; hR[i] = t;
      i = p;
    }
  }

  function pop() {
    const s = hSum[0];
    const l = hL[0];
    const r = hR[0];
    hSize--;
    if (hSize > 0) {
      hSum[0] = hSum[hSize];
      hL[0] = hL[hSize];
      hR[0] = hR[hSize];
      let i = 0;
      while (true) {
        let best = i;
        const left = (i << 1) + 1;
        const right = left + 1;
        if (left < hSize && hSum[left] > hSum[best]) best = left;
        if (right < hSize && hSum[right] > hSum[best]) best = right;
        if (best === i) break;
        let t = hSum[i]; hSum[i] = hSum[best]; hSum[best] = t;
        t = hL[i]; hL[i] = hL[best]; hL[best] = t;
        t = hR[i]; hR[i] = hR[best]; hR[best] = t;
        i = best;
      }
    }
    return [s, l, r];
  }

  const base = n + 1;
  const seen = new Set();
  push(pref[n] - pref[0], 0, n - 1);
  seen.add(n - 1);

  const out = new Array(k);
  for (let i = 0; i < k; i++) {
    const [s, l, r] = pop();
    out[i] = s;
    if (l < r) {
      const k1 = (l + 1) * base + r;
      if (!seen.has(k1)) {
        seen.add(k1);
        push(pref[r + 1] - pref[l + 1], l + 1, r);
      }
      const k2 = l * base + (r - 1);
      if (!seen.has(k2)) {
        seen.add(k2);
        push(pref[r] - pref[l], l, r - 1);
      }
    }
  }
  console.log(out.join(' '));
}

solve();
