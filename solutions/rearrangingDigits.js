const fs = require('fs');

const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(input[idx++], 10);
const nextNum = () => Number(input[idx++]);

const W = [1, 11, 121, 1331, 14641, 161051, 1771561, 19487171, 214358881, 0];
const BASE_KEY = (1 + 11 + 121 + 1331 + 14641 + 161051 + 1771561 + 19487171 + 214358881) * 5;
const BLOCK = 100000;
const MAXP = 49999;

const map0 = new Map();
const map1 = new Map();
for (let r = 0; r < BLOCK; r++) {
  let x = r;
  let c = 0;
  let key = BASE_KEY;
  for (let i = 0; i < 5; i++) {
    const d = x % 10;
    x = (x / 10) | 0;
    const s = 2 * d + c;
    const nd = s >= 10 ? s - 10 : s;
    c = s >= 10 ? 1 : 0;
    key += W[d] - W[nd];
  }
  const mp = c === 0 ? map0 : map1;
  let arr = mp.get(key);
  if (!arr) {
    arr = [];
    mp.set(key, arr);
  }
  arr.push(r);
}

function getPrefixLen(p) {
  if (p >= 1 && p <= 4) return 1;
  if (p >= 10 && p <= 49) return 2;
  if (p >= 100 && p <= 499) return 3;
  if (p >= 1000 && p <= 4999) return 4;
  if (p >= 10000 && p <= 49999) return 5;
  return 0;
}

function getPrefixKey(p, lenP, cin) {
  let x = p;
  let c = cin;
  let key = BASE_KEY;
  for (let i = 0; i < lenP; i++) {
    const d = x % 10;
    x = (x / 10) | 0;
    const s = 2 * d + c;
    const nd = s >= 10 ? s - 10 : s;
    c = s >= 10 ? 1 : 0;
    key += W[nd] - W[d];
  }
  return c === 0 ? key : -1;
}

const pref = new Int32Array(MAXP + 1);
for (let p = 1; p <= MAXP; p++) {
  let cnt = 0;
  const lenP = getPrefixLen(p);
  if (lenP > 0) {
    const k0 = getPrefixKey(p, lenP, 0);
    if (k0 !== -1) {
      const a0 = map0.get(k0);
      if (a0) cnt += a0.length;
    }
    const k1 = getPrefixKey(p, lenP, 1);
    if (k1 !== -1) {
      const a1 = map1.get(k1);
      if (a1) cnt += a1.length;
    }
  }
  pref[p] = pref[p - 1] + cnt;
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

function countUpTo(n) {
  if (n < BLOCK) return 0;
  if (n >= 5000000000) return pref[MAXP];
  const p = Math.floor(n / BLOCK);
  const rem = n - p * BLOCK;
  let res = pref[p - 1];
  const lenP = getPrefixLen(p);
  if (lenP > 0) {
    const k0 = getPrefixKey(p, lenP, 0);
    if (k0 !== -1) {
      const a0 = map0.get(k0);
      if (a0) res += upperBound(a0, rem);
    }
    const k1 = getPrefixKey(p, lenP, 1);
    if (k1 !== -1) {
      const a1 = map1.get(k1);
      if (a1) res += upperBound(a1, rem);
    }
  }
  return res;
}

const T = nextInt();
const out = new Array(T);
for (let t = 0; t < T; t++) {
  const a = nextNum();
  const b = nextNum();
  out[t] = countUpTo(b) - countUpTo(a - 1);
}

console.log(out.join('\n'));
