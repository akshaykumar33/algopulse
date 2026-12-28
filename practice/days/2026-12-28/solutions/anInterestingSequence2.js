const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = buf[pos];
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const MAXM = 4000001;
const phi = new Int32Array(MAXM + 1);
const ans = new Float64Array(MAXM + 1);

for (let i = 1; i <= MAXM; i++) phi[i] = i;
for (let i = 2; i <= MAXM; i++) {
  if (phi[i] === i) {
    for (let j = i; j <= MAXM; j += i) {
      phi[j] -= (phi[j] / i) | 0;
    }
  }
}

for (let d = 1; d <= MAXM; d += 2) {
  for (let m = d; m <= MAXM; m += d) {
    if ((m & 1) === 1) {
      ans[m] += d * phi[(m / d) | 0];
    }
  }
}

const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const k = readInt();
    const m = (k << 2) + 1;
    output.push(((m + ans[m]) * 0.5) - 1);
  }
  process.stdout.write(output.join('\n') + '\n');
}

solve();
