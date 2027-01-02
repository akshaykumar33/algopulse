const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

function nextChar() {
  while (pos < len && buf[pos] <= 32) pos++;
  return buf[pos++];
}

const MOD = 1000000007;

function mulMod(a, b) {
  const bHi = b >>> 15;
  const bLo = b & 32767;
  const pHi = (a * bHi) % MOD;
  return (pHi * 32768 + a * bLo) % MOD;
}

function fibMat(k) {
  let ra = 1, rb = 0, rc = 1;
  let ba = 1, bb = 1, bc = 0;
  let e = k;
  while (e > 0) {
    if (e & 1) {
      const na = (mulMod(ra, ba) + mulMod(rb, bb)) % MOD;
      const nb = (mulMod(ra, bb) + mulMod(rb, bc)) % MOD;
      const nc = (mulMod(rb, bb) + mulMod(rc, bc)) % MOD;
      ra = na;
      rb = nb;
      rc = nc;
    }
    e >>= 1;
    if (e > 0) {
      const na = (mulMod(ba, ba) + mulMod(bb, bb)) % MOD;
      const nb = (mulMod(ba, bb) + mulMod(bb, bc)) % MOD;
      const nc = (mulMod(bb, bb) + mulMod(bc, bc)) % MOD;
      ba = na;
      bb = nb;
      bc = nc;
    }
  }
  return [(ra + 1) % MOD, rb, (rc + 1) % MOD];
}

function solve() {
  const n = nextInt();
  const m = nextInt();
  let size = 1;
  while (size < n) size <<= 1;

  const ta = new Float64Array(size << 1);
  const tb = new Float64Array(size << 1);
  const tc = new Float64Array(size << 1);
  ta.fill(1);
  tc.fill(1);

  for (let i = 0; i < n; i++) {
    const val = nextInt();
    const [a, b, c] = fibMat(val);
    const p = size + i;
    ta[p] = a;
    tb[p] = b;
    tc[p] = c;
  }

  for (let i = size - 1; i >= 1; i--) {
    const l = i << 1;
    const r = l | 1;
    const la = ta[l], lb = tb[l], lc = tc[l];
    const ra = ta[r], rb = tb[r], rc = tc[r];
    ta[i] = (mulMod(la, ra) + mulMod(lb, rb)) % MOD;
    tb[i] = (mulMod(la, rb) + mulMod(lb, rc)) % MOD;
    tc[i] = (mulMod(lb, rb) + mulMod(lc, rc)) % MOD;
  }

  const out = [];
  for (let q = 0; q < m; q++) {
    const type = nextChar();
    if (type === 67) {
      const x = nextInt() - 1;
      const y = nextInt();
      const [a, b, c] = fibMat(y);
      let p = size + x;
      ta[p] = a;
      tb[p] = b;
      tc[p] = c;
      for (p >>= 1; p >= 1; p >>= 1) {
        const l = p << 1;
        const r = l | 1;
        const la = ta[l], lb = tb[l], lc = tc[l];
        const ra = ta[r], rb = tb[r], rc = tc[r];
        ta[p] = (mulMod(la, ra) + mulMod(lb, rb)) % MOD;
        tb[p] = (mulMod(la, rb) + mulMod(lb, rc)) % MOD;
        tc[p] = (mulMod(lb, rb) + mulMod(lc, rc)) % MOD;
      }
    } else {
      let l = nextInt() - 1 + size;
      let r = nextInt() - 1 + size;
      let ra = 1, rb = 0, rc = 1;
      while (l <= r) {
        if (l & 1) {
          const la = ta[l], lb = tb[l], lc = tc[l];
          const na = (mulMod(ra, la) + mulMod(rb, lb)) % MOD;
          const nb = (mulMod(ra, lb) + mulMod(rb, lc)) % MOD;
          const nc = (mulMod(rb, lb) + mulMod(rc, lc)) % MOD;
          ra = na;
          rb = nb;
          rc = nc;
          l++;
        }
        if (!(r & 1)) {
          const la = ta[r], lb = tb[r], lc = tc[r];
          const na = (mulMod(ra, la) + mulMod(rb, lb)) % MOD;
          const nb = (mulMod(ra, lb) + mulMod(rb, lc)) % MOD;
          const nc = (mulMod(rb, lb) + mulMod(rc, lc)) % MOD;
          ra = na;
          rb = nb;
          rc = nc;
          r--;
        }
        l >>= 1;
        r >>= 1;
      }
      out.push(rb);
    }
  }
  console.log(out.join('\n'));
}

solve();
