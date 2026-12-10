const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

function solve() {
  if (buf.length === 0) return;
  const n = nextInt();
  const a = new Int32Array(n);
  let sum = 0;
  let orAll = 0;
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    a[i] = x;
    sum += x;
    orAll |= x;
  }
  if ((sum & 1) === 1) {
    process.stdout.write('0\n');
    return;
  }
  const half = sum >> 1;
  const dp = new Uint8Array(half + 1);
  dp[0] = 1;
  let curMax = 0;
  for (let i = 0; i < n; i++) {
    const x = a[i];
    if (x > half) continue;
    curMax += x;
    if (curMax > half) curMax = half;
    for (let s = curMax; s >= x; s--) {
      if (dp[s - x]) dp[s] = 1;
    }
  }
  if (dp[half] === 0) {
    process.stdout.write('0\n');
    return;
  }
  const lowbit = orAll & -orAll;
  let idx = 1;
  for (let i = 0; i < n; i++) {
    if ((a[i] & lowbit) !== 0) {
      idx = i + 1;
      break;
    }
  }
  process.stdout.write('1\n' + idx + '\n');
}

solve();
