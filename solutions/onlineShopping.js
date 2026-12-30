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

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  if (isNaN(T)) return;
  for (let t = 0; t < T; t++) {
    const N = readInt();
    const M = readInt();
    const P = new Int32Array(N * M);
    for (let i = 0; i < N * M; i++) P[i] = readInt();

    const dp = new Float64Array(M);
    for (let j = 0; j < M; j++) dp[j] = P[j];

    for (let i = 0; i < N - 1; i++) {
      let minPrev = dp[0];
      for (let j = 1; j < M; j++) {
        if (dp[j] < minPrev) minPrev = dp[j];
      }
      const nextBase = (i + 1) * M;
      for (let j = 0; j < M; j++) {
        const d = readInt();
        const pNext = P[nextBase + j];
        const disc = pNext > d ? pNext - d : 0;
        const opt1 = dp[j] + disc;
        const opt2 = minPrev + pNext;
        dp[j] = opt1 < opt2 ? opt1 : opt2;
      }
    }
    for (let j = 0; j < M; j++) readInt();

    let ans = dp[0];
    for (let j = 1; j < M; j++) {
      if (dp[j] < ans) ans = dp[j];
    }
    print(ans);
  }
}

solve();
printAll();
