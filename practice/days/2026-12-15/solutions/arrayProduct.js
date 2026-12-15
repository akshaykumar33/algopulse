'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (buf[pos] === 45) {
      sign = -1;
      pos++;
    }
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return sign * v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const zeros = [];
  const keep = [];
  let negCount = 0;
  let maxNegVal = -2e9;
  let maxNegIdx = -1;
  for (let i = 1; i <= n; i++) {
    const x = nextInt();
    if (x === 0) {
      zeros.push(i);
    } else {
      if (x < 0) {
        negCount++;
        if (x > maxNegVal) {
          maxNegVal = x;
          maxNegIdx = i;
        }
      }
      keep.push(i);
    }
  }
  const drop = zeros.slice();
  const skipIdx = negCount % 2 === 1 ? maxNegIdx : -1;
  const kept = [];
  for (let i = 0; i < keep.length; i++) {
    if (keep[i] === skipIdx) drop.push(skipIdx);
    else kept.push(keep[i]);
  }
  const out = [];
  if (kept.length === 0) {
    for (let i = 0; i + 1 < drop.length; i++) {
      out.push('1 ' + drop[i] + ' ' + drop[i + 1]);
    }
  } else {
    if (drop.length > 0) {
      for (let i = 0; i + 1 < drop.length; i++) {
        out.push('1 ' + drop[i] + ' ' + drop[i + 1]);
      }
      out.push('2 ' + drop[drop.length - 1]);
    }
    for (let i = 0; i + 1 < kept.length; i++) {
      out.push('1 ' + kept[i] + ' ' + kept[i + 1]);
    }
  }
  console.log(out.join('\n'));
}

solve();
