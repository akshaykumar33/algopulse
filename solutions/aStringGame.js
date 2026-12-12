'use strict';

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;

function readInt() {
  const n = input.length;
  while (pos < n && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= n) return 0;
  let sign = 1;
  if (input.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < n) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res * sign;
}

function readToken() {
  const n = input.length;
  while (pos < n && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= n) return '';
  const start = pos;
  while (pos < n && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const s = readToken();
    const n = readInt();
    const dict = new Set();
    for (let i = 0; i < n; i++) dict.add(readToken());
    const len = s.length;
    const matches = Array.from({ length: len }, () => []);
    for (let a = 0; a < len; a++) {
      for (let b = a + 1; b <= len; b++) {
        if (dict.has(s.slice(a, b))) matches[a].push(b);
      }
    }
    const stride = len + 1;
    const dp = new Int32Array(stride * stride);
    const seen = new Int32Array(stride * stride + 5);
    let tag = 0;
    for (let d = 1; d <= len; d++) {
      for (let l = 0; l <= len - d; l++) {
        const r = l + d;
        tag++;
        for (let a = l; a < r; a++) {
          const ends = matches[a];
          for (let j = 0; j < ends.length; j++) {
            const b = ends[j];
            if (b > r) break;
            const g = dp[l * stride + a] ^ dp[b * stride + r];
            seen[g] = tag;
          }
        }
        let mex = 0;
        while (seen[mex] === tag) mex++;
        dp[l * stride + r] = mex;
      }
    }
    print(dp[len] !== 0 ? 'Teddy' : 'Tracy');
  }
}

solve();
printAll();
