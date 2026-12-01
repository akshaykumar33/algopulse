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
  const q = nextInt();
  const c = nextInt();
  const mod = c + 1;
  const w = 101;
  const pref = new Array(mod);
  for (let p = 0; p < mod; p++) pref[p] = new Int32Array(w * w);
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    const y = nextInt();
    const s = nextInt();
    const idx = x * w + y;
    for (let p = 0; p < mod; p++) {
      pref[p][idx] += (s + p) % mod;
    }
  }
  for (let p = 0; p < mod; p++) {
    const arr = pref[p];
    for (let x = 1; x <= 100; x++) {
      const row = x * w;
      const prevRow = (x - 1) * w;
      for (let y = 1; y <= 100; y++) {
        arr[row + y] += arr[prevRow + y] + arr[row + y - 1] - arr[prevRow + y - 1];
      }
    }
  }
  const out = new Array(q);
  for (let i = 0; i < q; i++) {
    const t = nextInt() % mod;
    const x1 = nextInt();
    const y1 = nextInt();
    const x2 = nextInt();
    const y2 = nextInt();
    const arr = pref[t];
    out[i] = arr[x2 * w + y2] - arr[(x1 - 1) * w + y2] - arr[x2 * w + (y1 - 1)] + arr[(x1 - 1) * w + (y1 - 1)];
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
