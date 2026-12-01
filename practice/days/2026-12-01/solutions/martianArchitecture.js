'use strict';
const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let pos = 0;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let res = 0;
    while (pos < len && buf[pos] > 32) {
      res = res * 10 + (buf[pos++] - 48);
    }
    return res;
  }
  const n = nextInt();
  const m = nextInt();
  const k = nextInt();
  const d0 = new Float64Array(n + 2);
  const d1 = new Int32Array(n + 2);
  for (let i = 0; i < m; i++) {
    const a = nextInt();
    const b = nextInt();
    const c = nextInt();
    const v = c - a;
    d0[a] += v;
    d0[b + 1] -= v;
    d1[a] += 1;
    d1[b + 1] -= 1;
  }
  const val = new Float64Array(n + 1);
  let s0 = 0;
  let s1 = 0;
  for (let x = 1; x <= n; x++) {
    s0 += d0[x];
    s1 += d1[x];
    val[x] = s0 + s1 * x;
  }
  let ans = 0;
  for (let i = 0; i < k; i++) {
    ans += val[nextInt()];
  }
  process.stdout.write(ans + '\n');
}

solve();
