const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function lowerBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function upperBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] <= target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    const q = parseInt(data[ptr++], 10);
    const v = new Int32Array(n + 1);
    const sv = new Int32Array(n);
    for (let i = 1; i <= n; i++) {
      const val = parseInt(data[ptr++], 10);
      v[i] = val;
      sv[i - 1] = val;
    }
    sv.sort();
    for (let i = 0; i < q; i++) {
      const x = parseInt(data[ptr++], 10);
      const y = parseInt(data[ptr++], 10);
      if (x === y) {
        out.push('0 1');
        continue;
      }
      const vx = v[x];
      const vy = v[y];
      const lo = vx < vy ? vx : vy;
      const hi = vx > vy ? vx : vy;
      const cost = hi - lo + (y - x);
      const len = upperBound(sv, hi) - lowerBound(sv, lo);
      out.push(cost + ' ' + len);
    }
  }
  console.log(out.join('\n'));
}

solve();
