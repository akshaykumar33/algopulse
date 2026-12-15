'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const h = nextInt();
  const x1 = new Int32Array(n);
  const x2 = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    x1[i] = nextInt();
    x2[i] = nextInt();
  }
  let r = 0;
  let segSum = x2[0] - x1[0];
  let gapSum = 0;
  let ans = h + segSum;
  for (let l = 0; l < n; l++) {
    while (r + 1 < n && gapSum + (x1[r + 1] - x2[r]) < h) {
      gapSum += x1[r + 1] - x2[r];
      r++;
      segSum += x2[r] - x1[r];
    }
    if (h + segSum > ans) ans = h + segSum;
    segSum -= x2[l] - x1[l];
    if (l < r) {
      gapSum -= x1[l + 1] - x2[l];
    } else if (l + 1 < n) {
      r = l + 1;
      segSum = x2[r] - x1[r];
      gapSum = 0;
    }
  }
  console.log(ans);
}

solve();
