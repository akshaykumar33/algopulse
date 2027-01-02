const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const MAXV = 100000;

function solve() {
  const n = nextInt();
  const q = nextInt();
  const a = new Int32Array(n + 1);
  let maxA = 0;
  for (let i = 1; i <= n; i++) {
    const v = nextInt();
    a[i] = v;
    if (v > maxA) maxA = v;
  }

  const head = new Int32Array(n + 1);
  head.fill(-1);
  const nextE = new Int32Array(2 * q);
  const qK = new Int32Array(2 * q);
  const qId = new Int32Array(2 * q);
  let ePtr = 0;

  for (let i = 0; i < q; i++) {
    const l = nextInt();
    const r = nextInt();
    const k = nextInt();
    nextE[ePtr] = head[r];
    qK[ePtr] = k;
    qId[ePtr] = i + 1;
    head[r] = ePtr++;
    if (l > 1) {
      nextE[ePtr] = head[l - 1];
      qK[ePtr] = k;
      qId[ePtr] = -(i + 1);
      head[l - 1] = ePtr++;
    }
  }

  const spf = new Int32Array(maxA + 1);
  for (let i = 2; i <= maxA; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      if (i * i <= maxA) {
        for (let j = i * i; j <= maxA; j += i) {
          if (spf[j] === 0) spf[j] = i;
        }
      }
    }
  }

  const cnt = new Int32Array(MAXV + 1);
  const ans = new Int32Array(q);
  const divs = new Int32Array(256);

  for (let i = 1; i <= n; i++) {
    let x = a[i];
    let dLen = 1;
    divs[0] = 1;
    while (x > 1) {
      const p = spf[x];
      let e = 0;
      while (x % p === 0) {
        x = (x / p) | 0;
        e++;
      }
      const prevLen = dLen;
      let mul = p;
      for (let c = 0; c < e; c++) {
        for (let j = 0; j < prevLen; j++) {
          divs[dLen++] = divs[j] * mul;
        }
        mul *= p;
      }
    }
    for (let j = 0; j < dLen; j++) {
      cnt[divs[j]]++;
    }
    for (let e = head[i]; e !== -1; e = nextE[e]) {
      const k = qK[e];
      const id = qId[e];
      if (id > 0) ans[id - 1] += cnt[k];
      else ans[-id - 1] -= cnt[k];
    }
  }

  const out = new Array(q);
  for (let i = 0; i < q; i++) out[i] = ans[i];
  console.log(out.join('\n'));
}

solve();
