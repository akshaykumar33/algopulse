const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let val = 0;
  while (pos < len && buf[pos] > 32) {
    val = val * 10 + (buf[pos++] - 48);
  }
  return val;
}

const MAXV = 100000;
const spf = new Int32Array(MAXV + 1);
for (let i = 2; i <= MAXV; i++) {
  if (spf[i] === 0) {
    spf[i] = i;
    if (i * i <= MAXV) {
      for (let j = i * i; j <= MAXV; j += i) {
        if (spf[j] === 0) spf[j] = i;
      }
    }
  }
}

const n = nextInt();
const m = nextInt();
const a = new Int32Array(n + 1);

const primePos = new Array(MAXV + 1);
const primeVal = new Array(MAXV + 1);
const valPos = new Array(MAXV + 1);

for (let i = 1; i <= n; i++) {
  const v = nextInt();
  a[i] = v;
  if (!valPos[v]) valPos[v] = [];
  valPos[v].push(i);
  let x = v;
  while (x > 1) {
    const p = spf[x];
    while (x % p === 0) x = (x / p) | 0;
    if (!primePos[p]) {
      primePos[p] = [];
      primeVal[p] = [];
    }
    primePos[p].push(i);
    primeVal[p].push(v);
  }
}

const primeSeg = new Array(MAXV + 1);
for (let p = 2; p <= MAXV; p++) {
  if (!primePos[p]) continue;
  const vals = primeVal[p];
  const sz = vals.length;
  const seg = new Int32Array(sz << 1);
  for (let i = 0; i < sz; i++) seg[sz + i] = vals[i];
  for (let i = sz - 1; i >= 1; i--) {
    const lv = seg[i << 1];
    const rv = seg[(i << 1) | 1];
    seg[i] = lv > rv ? lv : rv;
  }
  primeSeg[p] = seg;
  primeVal[p] = null;
}

function lowerBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function upperBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] <= target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function querySeg(seg, sz, l, r) {
  let res = -1;
  l += sz;
  r += sz;
  while (l < r) {
    if (l & 1) {
      if (seg[l] > res) res = seg[l];
      l++;
    }
    if (r & 1) {
      r--;
      if (seg[r] > res) res = seg[r];
    }
    l >>= 1;
    r >>= 1;
  }
  return res;
}

const out = new Array(m);
for (let i = 0; i < m; i++) {
  let g = nextInt();
  const x = nextInt();
  const y = nextInt();
  let best = -1;
  while (g > 1) {
    const p = spf[g];
    while (g % p === 0) g = (g / p) | 0;
    const ps = primePos[p];
    if (!ps) continue;
    const l = lowerBound(ps, x);
    const r = upperBound(ps, y);
    if (l < r) {
      const mx = querySeg(primeSeg[p], ps.length, l, r);
      if (mx > best) best = mx;
    }
  }
  if (best === -1) {
    out[i] = '-1 -1';
  } else {
    const vp = valPos[best];
    const cnt = upperBound(vp, y) - lowerBound(vp, x);
    out[i] = best + ' ' + cnt;
  }
}

console.log(out.join('\n'));
