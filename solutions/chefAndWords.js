'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readNum = () => Number(data[ptr++]);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const S = 26;
const SZ = S * S;

function matMul(a, b, out) {
  out.fill(0);
  for (let i = 0; i < S; i++) {
    const iOff = i * S;
    for (let k = 0; k < S; k++) {
      const aik = a[iOff + k];
      if (aik === 0) continue;
      const kOff = k * S;
      for (let j = 0; j < S; j++) {
        out[iOff + j] += aik * b[kOff + j];
      }
    }
  }
}

function solve() {
  if (!data[0]) return;
  const T = readInt();
  const base = new Float64Array(SZ);
  const res = new Float64Array(SZ);
  const tmp = new Float64Array(SZ);

  for (let t = 0; t < T; t++) {
    const N = readInt();
    let K = readInt();
    const s = readStr();
    const sLen = s.length;

    for (let i = 0; i < SZ; i++) base[i] = readNum();

    res.fill(0);
    for (let i = 0; i < S; i++) res[i * S + i] = 1;

    while (K > 0) {
      if (K & 1) {
        matMul(res, base, tmp);
        res.set(tmp);
      }
      K >>= 1;
      if (K > 0) {
        matMul(base, base, tmp);
        base.set(tmp);
      }
    }

    const sCodes = new Int32Array(sLen);
    for (let p = 0; p < sLen; p++) sCodes[p] = s.charCodeAt(p) - 97;

    const seen = new Set();
    let ans = 0;
    for (let i = 0; i < N; i++) {
      const w = readStr();
      if (w.length !== sLen || seen.has(w)) continue;
      seen.add(w);
      let prob = 1;
      for (let p = 0; p < sLen; p++) {
        prob *= res[sCodes[p] * S + (w.charCodeAt(p) - 97)];
      }
      ans += prob;
    }

    print(ans.toFixed(15));
  }
}

solve();
printAll();
