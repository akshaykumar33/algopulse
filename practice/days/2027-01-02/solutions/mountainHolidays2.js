const fs = require('fs');
const data = fs.readFileSync(0);
let ptr = 0;
const len = data.length;

function readInt() {
  while (ptr < len && data[ptr] <= 32) ptr++;
  if (ptr >= len) return 0;
  let sign = 1;
  if (data[ptr] === 45) {
    sign = -1;
    ptr++;
  }
  let res = 0;
  while (ptr < len && data[ptr] > 32) {
    res = res * 10 + (data[ptr] - 48);
    ptr++;
  }
  return res * sign;
}

const MOD = 1000000009;
const OFFSET = 4000000;
const last = new Int32Array(8000001);
const used = new Int32Array(1000001);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let prev = readInt();
    let dp = 1;
    let usedLen = 0;
    for (let i = 1; i < n; i++) {
      const cur = readInt();
      const idx = cur - prev + OFFSET;
      prev = cur;
      const old = last[idx];
      let next = dp + dp - old;
      if (next >= MOD) next -= MOD;
      if (next < 0) next += MOD;
      if (old === 0) used[usedLen++] = idx;
      last[idx] = dp;
      dp = next;
    }
    let ans = dp - 1;
    if (ans < 0) ans += MOD;
    print(ans);
    for (let i = 0; i < usedLen; i++) {
      last[used[i]] = 0;
    }
  }
}

solve();
printAll();
