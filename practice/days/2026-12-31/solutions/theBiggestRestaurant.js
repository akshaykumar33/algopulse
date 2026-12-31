'use strict';

const fs = require('fs');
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

function solve() {
  const T = nextInt();
  const maxN = 100005;
  const xBuf = new Int32Array(maxN);
  const hBuf = new Int32Array(maxN);
  const wBuf = new Int32Array(maxN);
  const out = new Array(T);

  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    for (let i = 0; i < n; i++) {
      xBuf[i] = nextInt();
      hBuf[i] = nextInt();
    }
    wBuf[0] = xBuf[1] - xBuf[0];
    for (let i = 1; i < n - 1; i++) {
      wBuf[i] = xBuf[i + 1] - xBuf[i - 1];
    }
    wBuf[n - 1] = xBuf[n - 1] - xBuf[n - 2];

    const ws = wBuf.subarray(0, n);
    const hs = hBuf.subarray(0, n);
    ws.sort();
    hs.sort();

    let ans = 0n;
    for (let i = 0; i < n; i++) {
      ans += BigInt(ws[i]) * BigInt(hs[i]);
    }
    out[tc] = ans.toString();
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
