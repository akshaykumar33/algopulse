'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

const readInt = () => {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  if (ptr >= len) return NaN;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
};

const readBit = () => {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  return buf[ptr++] - 48;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const TM_LEN = 32;
const TM = new Uint8Array(TM_LEN);
for (let i = 0; i < TM_LEN; i++) {
  let x = i;
  let p = 0;
  while (x > 0) {
    p ^= x & 1;
    x >>= 1;
  }
  TM[i] = p;
}

const smallLookup = new Int8Array(4 * 16);
smallLookup.fill(-1);
for (let l = 1; l <= 4; l++) {
  for (let mask = 0; mask < (1 << l); mask++) {
    let found = -1;
    for (let i = 0; i + l <= TM_LEN; i++) {
      let ok = true;
      for (let j = 0; j < l; j++) {
        if (TM[i + j] !== ((mask >> (l - 1 - j)) & 1)) {
          ok = false;
          break;
        }
      }
      if (ok) {
        found = i;
        break;
      }
    }
    smallLookup[(l - 1) * 16 + mask] = found;
  }
}

function findFirst(c, m) {
  const ans = new Int32Array(m);
  ans.fill(-1);

  if (m <= 4) {
    let mask = 0;
    for (let i = 0; i < m; i++) {
      mask = (mask << 1) | c[i];
      ans[i] = smallLookup[i * 16 + mask];
    }
    return ans;
  }

  let evenMax = m;
  for (let i = 0; i + 1 < m; i += 2) {
    if (c[i] === c[i + 1]) {
      evenMax = i + 1;
      break;
    }
  }
  let oddMax = m;
  for (let i = 1; i + 1 < m; i += 2) {
    if (c[i] === c[i + 1]) {
      oddMax = i + 1;
      break;
    }
  }

  let allAlt = true;
  for (let i = 0; i < 4; i++) {
    if (c[i] === c[i + 1]) {
      allAlt = false;
      break;
    }
  }
  if (allAlt) {
    if (evenMax > 4) evenMax = 4;
    if (oddMax > 4) oddMax = 4;
  }

  if (evenMax > 0) {
    const em = (evenMax + 1) >> 1;
    const ec = new Uint8Array(em);
    for (let j = 0; j < em; j++) ec[j] = c[j << 1];
    const er = findFirst(ec, em);
    for (let s = 0; s < evenMax; s++) {
      const p = er[s >> 1];
      if (p !== -1) ans[s] = p << 1;
    }
  }

  if (oddMax > 0) {
    const om = (oddMax >> 1) + 1;
    const oc = new Uint8Array(om);
    oc[0] = c[0] ^ 1;
    for (let j = 1; j < om; j++) oc[j] = c[(j << 1) - 1];
    const or = findFirst(oc, om);
    for (let s = 0; s < oddMax; s++) {
      const idx = s === 0 ? 0 : ((s + 1) >> 1);
      const p = or[idx];
      if (p !== -1) {
        const cand = (p << 1) + 1;
        if (ans[s] === -1 || cand < ans[s]) ans[s] = cand;
      }
    }
  }

  return ans;
}

function solve() {
  const T = readInt();
  if (isNaN(T)) return;
  for (let t = 0; t < T; t++) {
    const p = readInt();
    const c = new Uint8Array(p);
    for (let i = 0; i < p; i++) c[i] = readBit();
    const ans = findFirst(c, p);
    const out = new Array(p);
    for (let i = 0; i < p; i++) out[i] = ans[i];
    print(out.join(' '));
  }
}

solve();
printAll();
