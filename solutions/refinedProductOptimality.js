const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8');
const len = raw.length;
let ptr = 0;

function nextInt() {
  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return -1;
  let res = 0;
  while (ptr < len) {
    const c = raw.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const MOD = 998244353;

function mul(a, b) {
  return (((a * (b >>> 15)) % MOD) * 32768 + a * (b & 32767)) % MOD;
}

function modPow(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mul(res, b);
    b = mul(b, b);
    e >>>= 1;
  }
  return res;
}

function upperBound(arr, n, val) {
  let l = 0;
  let r = n;
  while (l < r) {
    const mid = (l + r) >>> 1;
    if (arr[mid] <= val) l = mid + 1;
    else r = mid;
  }
  return l;
}

function solve() {
  const T = nextInt();
  if (T < 0) return;
  const out = new Array(T);
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const q = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < n; i++) b[i] = nextInt();

    const sa = new Int32Array(a);
    const sb = new Int32Array(b);
    sa.sort();
    sb.sort();

    let prod = 1;
    for (let i = 0; i < n; i++) {
      prod = mul(prod, sa[i] < sb[i] ? sa[i] : sb[i]);
    }

    const qIdx = new Int32Array(q);
    const denArr = new Int32Array(q);
    let m = 0;

    for (let i = 1; i <= q; i++) {
      const o = nextInt();
      const x = nextInt() - 1;
      if (o === 1) {
        const v = a[x]++;
        const pos = upperBound(sa, n, v) - 1;
        if (sa[pos] < sb[pos]) {
          qIdx[m] = i;
          denArr[m] = v;
          m++;
        }
        sa[pos]++;
      } else {
        const v = b[x]++;
        const pos = upperBound(sb, n, v) - 1;
        if (sb[pos] < sa[pos]) {
          qIdx[m] = i;
          denArr[m] = v;
          m++;
        }
        sb[pos]++;
      }
    }

    const row = new Int32Array(q + 1);
    row[0] = prod;
    if (m > 0) {
      const pref = new Int32Array(m);
      pref[0] = denArr[0];
      for (let k = 1; k < m; k++) {
        pref[k] = mul(pref[k - 1], denArr[k]);
      }
      let invAll = modPow(pref[m - 1], MOD - 2);
      const factor = new Int32Array(m);
      for (let k = m - 1; k >= 1; k--) {
        const invV = mul(invAll, pref[k - 1]);
        invAll = mul(invAll, denArr[k]);
        factor[k] = mul(denArr[k] + 1, invV);
      }
      factor[0] = mul(denArr[0] + 1, invAll);

      let p = 0;
      for (let i = 1; i <= q; i++) {
        if (p < m && qIdx[p] === i) {
          prod = mul(prod, factor[p++]);
        }
        row[i] = prod;
      }
    } else {
      for (let i = 1; i <= q; i++) row[i] = prod;
    }
    out[tc] = row.join(' ');
  }
  console.log(out.join('\n'));
}

solve();
