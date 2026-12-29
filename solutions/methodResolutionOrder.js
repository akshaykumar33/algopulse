const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val;
}

const MOD = 1000000007n;
const MAXN = 100000;
const ans = new Int32Array(MAXN + 1);
ans[1] = 1;
let cur = 1n;
let pw = 1n;
for (let i = 2; i <= MAXN; i++) {
  pw = (pw * 2n) % MOD;
  const term = (pw - 1n + MOD) % MOD;
  cur = (cur * term) % MOD;
  ans[i] = Number(cur);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    print(ans[n]);
  }
}

solve();
printAll();
