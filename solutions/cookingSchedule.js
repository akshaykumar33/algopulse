const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val;
}

function readBinStart() {
  while (idx < len && buf[idx] <= 32) idx++;
  return idx;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const start = readBinStart();
    idx = start + n;

    let diff0 = 0;
    let diff1 = 0;
    const runs = [];
    let cur = buf[start];
    let runLen = 1;
    if (cur !== 48) diff0++;
    else diff1++;

    for (let i = 1; i < n; i++) {
      const c = buf[start + i];
      const expect0 = (i & 1) === 0 ? 48 : 49;
      if (c !== expect0) diff0++;
      else diff1++;
      if (c === cur) {
        runLen++;
      } else {
        runs.push(runLen);
        cur = c;
        runLen = 1;
      }
    }
    runs.push(runLen);

    if (diff0 <= k || diff1 <= k) {
      print(1);
      continue;
    }

    let lo = 2;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const denom = mid + 1;
      let flips = 0;
      for (let i = 0; i < runs.length; i++) {
        flips += Math.floor(runs[i] / denom);
        if (flips > k) break;
      }
      if (flips <= k) hi = mid;
      else lo = mid + 1;
    }

    print(lo);
  }
}

solve();
printAll();
