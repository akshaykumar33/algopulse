const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function readInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  if (ptr >= len) return -1;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

const MAXA = 1000000;
const spf = new Int32Array(MAXA + 1);
for (let i = 2; i <= MAXA; i++) {
  if (spf[i] === 0) {
    spf[i] = i;
    if (i <= 1000) {
      for (let j = i * i; j <= MAXA; j += i) {
        if (spf[j] === 0) spf[j] = i;
      }
    }
  }
}

const lastPos = new Int32Array(MAXA + 1);
const output = [];

function solve() {
  const T = readInt();
  if (T < 0) return;
  let offset = 1;
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let left = offset - 1;
    let ans = 1;
    for (let i = 0; i < n; i++) {
      let x = readInt();
      const pos = offset + i;
      while (x > 1) {
        const p = spf[x];
        if (lastPos[p] > left) left = lastPos[p];
        lastPos[p] = pos;
        do {
          x = (x / p) | 0;
        } while (x % p === 0);
      }
      const cur = pos - left;
      if (cur > ans) ans = cur;
    }
    offset += n;
    output.push(ans >= 2 ? ans : -1);
  }
  console.log(output.join('\n'));
}

solve();
