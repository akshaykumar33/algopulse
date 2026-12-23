'use strict';

const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

const MOD = 1000000007;

function solve() {
  const n = nextInt();
  const b = nextInt();
  const a = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) a[i] = nextInt();

  const dp = new Int32Array(n + 2);
  const suf = new Int32Array(n + 3);
  dp[b] = 1;
  suf[b] = 1;

  for (let i = b - 1; i >= 1; i--) {
    let r = i + a[i];
    if (r > b) r = b;
    let ways = suf[i + 1] - suf[r + 1];
    if (ways < 0) ways += MOD;
    dp[i] = ways;
    let s = suf[i + 1] + ways;
    if (s >= MOD) s -= MOD;
    suf[i] = s;
  }

  const q = nextInt();
  const out = [];
  for (let i = 0; i < q; i++) {
    const s = nextInt();
    out.push(s <= b ? dp[s] : 0);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
