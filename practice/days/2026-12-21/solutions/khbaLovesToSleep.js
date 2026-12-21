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
    const k = nextInt();
    const x = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    a.sort();

    function can(d) {
      if (d === 0) return x + 1 >= k;
      let cnt = 0;
      let r = a[0] - d;
      if (r >= 0) cnt += r + 1;
      for (let i = 0; i < n - 1 && cnt < k; i++) {
        const l = a[i] + d;
        const rr = a[i + 1] - d;
        if (rr >= l) cnt += rr - l + 1;
      }
      const l = a[n - 1] + d;
      if (x >= l) cnt += x - l + 1;
      return cnt >= k;
    }

    let lo = 0;
    let hi = x;
    while (lo < hi) {
      const mid = (lo + hi + 1) >>> 1;
      if (can(mid)) lo = mid;
      else hi = mid - 1;
    }

    const res = new Array(k);
    let idx = 0;
    if (lo === 0) {
      for (let i = 0; i < k; i++) res[i] = i;
    } else {
      const r0 = a[0] - lo;
      for (let p = 0; p <= r0 && idx < k; p++) res[idx++] = p;
      for (let i = 0; i < n - 1 && idx < k; i++) {
        const l = a[i] + lo;
        const rr = a[i + 1] - lo;
        for (let p = l; p <= rr && idx < k; p++) res[idx++] = p;
      }
      const ln = a[n - 1] + lo;
      for (let p = ln; p <= x && idx < k; p++) res[idx++] = p;
    }

    out.push(res.join(' '));
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
