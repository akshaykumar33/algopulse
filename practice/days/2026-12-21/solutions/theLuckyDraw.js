const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function lisFrom(a, start, n, tails) {
  let len = 0;
  for (let k = 0; k < n; k++) {
    const x = a[start + k];
    if (len === 0 || x > tails[len - 1]) {
      tails[len++] = x;
    } else {
      let lo = 0;
      let hi = len - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tails[mid] < x) lo = mid + 1;
        else hi = mid;
      }
      tails[lo] = x;
    }
  }
  return len;
}

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    const a = new Int32Array(2 * n);
    for (let i = 0; i < n; i++) {
      const v = Number(input[ptr++]);
      a[i] = v;
      a[i + n] = v;
    }
    const tails = new Int32Array(n);
    let best = 0;
    if (n <= 400) {
      for (let i = 0; i < n; i++) {
        const cur = lisFrom(a, i, n, tails);
        if (cur > best) best = cur;
      }
    } else {
      const idx = new Int32Array(n);
      for (let i = 0; i < n; i++) idx[i] = i;
      idx.sort((i, j) => a[i] - a[j]);
      const limit = Math.min(n, 350);
      let checked = 0;
      for (let k = 0; k < n && checked < limit; k++) {
        const i = idx[k];
        if (a[i] === a[(i + n - 1) % n] && checked > 0) continue;
        checked++;
        const cur = lisFrom(a, i, n, tails);
        if (cur > best) best = cur;
      }
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
