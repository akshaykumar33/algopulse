const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const vals = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      vals[i] = v;
    }
    const c = new Int32Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      c[i] = nextInt();
      total += c[i];
    }

    vals.sort();
    let m = 0;
    for (let i = 0; i < n; i++) {
      if (i === 0 || vals[i] !== vals[i - 1]) vals[m++] = vals[i];
    }

    const bit = new Float64Array(m + 1);
    let best = 0;

    for (let i = 0; i < n; i++) {
      const target = a[i];
      let lo = 0;
      let hi = m - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (vals[mid] < target) lo = mid + 1;
        else hi = mid;
      }
      const r = lo + 1;
      let mx = 0;
      for (let j = r; j > 0; j -= j & -j) {
        if (bit[j] > mx) mx = bit[j];
      }
      const cur = mx + c[i];
      if (cur > best) best = cur;
      for (let j = r; j <= m; j += j & -j) {
        if (cur > bit[j]) bit[j] = cur;
      }
    }

    out.push(total - best);
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
