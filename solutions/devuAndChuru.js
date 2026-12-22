const fs = require('fs');
const buf = fs.readFileSync(0);
const bufLen = buf.length;
let pos = 0;

function readInt() {
  while (pos < bufLen && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < bufLen && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

function readChar() {
  while (pos < bufLen && buf[pos] <= 32) pos++;
  return buf[pos++];
}

function solve() {
  if (bufLen === 0) return;
  const n = readInt();
  const m = readInt();

  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();

  const L = new Int32Array(n);
  const R = new Int32Array(n);
  const stk = new Int32Array(n);

  let top = 0;
  for (let i = 0; i < n; i++) {
    const v = a[i];
    while (top > 0 && a[stk[top - 1]] <= v) top--;
    L[i] = top === 0 ? -1 : stk[top - 1];
    stk[top++] = i;
  }

  top = 0;
  for (let i = n - 1; i >= 0; i--) {
    const v = a[i];
    while (top > 0 && a[stk[top - 1]] < v) top--;
    R[i] = top === 0 ? n : stk[top - 1];
    stk[top++] = i;
  }

  const packed = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const par = ((i - L[i]) & (R[i] - i)) & 1;
    packed[i] = (a[i] << 1) | par;
  }
  packed.sort();

  const uVal = new Int32Array(n);
  const pref = new Uint8Array(n + 1);
  let uLen = 0;
  for (let i = 0; i < n; ) {
    const v = packed[i] >>> 1;
    let par = 0;
    while (i < n && (packed[i] >>> 1) === v) {
      par ^= packed[i] & 1;
      i++;
    }
    uVal[uLen] = v;
    pref[uLen + 1] = pref[uLen] ^ par;
    uLen++;
  }
  const totalPar = pref[uLen];

  const out = new Uint8Array(m);
  for (let i = 0; i < m; i++) {
    const op = readChar();
    const k = readInt();
    const st = readChar();

    let lo = 0;
    let hi = uLen;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (uVal[mid] < k) lo = mid + 1;
      else hi = mid;
    }

    let par = 0;
    if (op === 60) {
      par = pref[lo];
    } else if (op === 61) {
      par = lo < uLen && uVal[lo] === k ? pref[lo + 1] ^ pref[lo] : 0;
    } else {
      const idx2 = lo < uLen && uVal[lo] === k ? lo + 1 : lo;
      par = totalPar ^ pref[idx2];
    }

    if (par === 1) {
      out[i] = st;
    } else {
      out[i] = st === 68 ? 67 : 68;
    }
  }

  process.stdout.write(Buffer.from(out).toString('ascii') + '\n');
}

solve();
