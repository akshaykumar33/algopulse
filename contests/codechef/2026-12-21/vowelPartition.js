'use strict';
const fs = require('fs');

const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function readInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

function readTokenBounds() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  const start = ptr;
  while (ptr < len && buf[ptr] > 32) ptr++;
  return start;
}

const MOD = 1000000007;
const isVowel = new Uint8Array(128);
isVowel[97] = 1;
isVowel[101] = 1;
isVowel[105] = 1;
isVowel[111] = 1;
isVowel[117] = 1;

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const k = readInt();
  const start = readTokenBounds();
  let cnt = 0;
  let lastEnd = -1;
  let ans = 1;
  for (let i = 0; i < n; i++) {
    if (isVowel[buf[start + i]]) {
      cnt++;
      if (cnt === 1 && lastEnd !== -1) {
        ans = (ans * (i - lastEnd)) % MOD;
      }
      if (cnt === k) {
        lastEnd = i;
        cnt = 0;
      }
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
