const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const dataLen = data.length;

function readInt() {
  while (pos < dataLen && data.charCodeAt(pos) <= 32) pos++;
  let num = 0;
  while (pos < dataLen) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    pos++;
  }
  return num;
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

const pBuf = new Int32Array(10);
const dBuf = new Int32Array(64);
const sBuf = new Int8Array(64);

function getDivs(x) {
  let pc = 0;
  while (x > 1) {
    const p = spf[x];
    pBuf[pc++] = p;
    while (x % p === 0) x = (x / p) | 0;
  }
  let dc = 1;
  dBuf[0] = 1;
  sBuf[0] = 1;
  for (let i = 0; i < pc; i++) {
    const p = pBuf[i];
    const cur = dc;
    for (let j = 0; j < cur; j++) {
      dBuf[dc] = dBuf[j] * p;
      sBuf[dc] = -sBuf[j];
      dc++;
    }
  }
  return dc;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const n = readInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();

  const B = 512;
  const numBlocks = ((n + B - 1) / B) | 0;
  const cnt = new Uint16Array((MAXV + 1) * numBlocks);

  for (let i = 0; i < n; i++) {
    const b = (i / B) | 0;
    const dc = getDivs(a[i]);
    for (let j = 1; j < dc; j++) {
      cnt[dBuf[j] * numBlocks + b]++;
    }
  }

  const q = readInt();
  const out = [];

  for (let qi = 0; qi < q; qi++) {
    const type = readInt();
    if (type === 1) {
      const idx = readInt() - 1;
      const val = readInt();
      const old = a[idx];
      if (old !== val) {
        const b = (idx / B) | 0;
        let dc = getDivs(old);
        for (let j = 1; j < dc; j++) {
          cnt[dBuf[j] * numBlocks + b]--;
        }
        a[idx] = val;
        dc = getDivs(val);
        for (let j = 1; j < dc; j++) {
          cnt[dBuf[j] * numBlocks + b]++;
        }
      }
    } else {
      const l = readInt() - 1;
      const r = readInt() - 1;
      const g = readInt();
      if (g === 1) {
        out.push(r - l + 1);
        continue;
      }
      const bL = (l / B) | 0;
      const bR = (r / B) | 0;
      let ans = 0;
      if (bL === bR) {
        for (let i = l; i <= r; i++) {
          if (gcd(a[i], g) === 1) ans++;
        }
      } else {
        const endL = (bL + 1) * B;
        for (let i = l; i < endL; i++) {
          if (gcd(a[i], g) === 1) ans++;
        }
        const startR = bR * B;
        for (let i = startR; i <= r; i++) {
          if (gcd(a[i], g) === 1) ans++;
        }
        const fullL = bL + 1;
        const fullR = bR - 1;
        if (fullL <= fullR) {
          ans += (fullR - fullL + 1) * B;
          const dc = getDivs(g);
          for (let j = 1; j < dc; j++) {
            const base = dBuf[j] * numBlocks;
            let s = 0;
            for (let b = fullL; b <= fullR; b++) {
              s += cnt[base + b];
            }
            ans += sBuf[j] * s;
          }
        }
      }
      out.push(ans);
    }
  }

  console.log(out.join('\n'));
}

solve();
