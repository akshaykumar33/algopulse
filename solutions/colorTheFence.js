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
  const v = nextInt();
  const a = new Int32Array(10);
  let minCost = 1000000;
  let minD = 1;
  for (let d = 1; d <= 9; d++) {
    a[d] = nextInt();
    if (a[d] <= minCost) {
      minCost = a[d];
      minD = d;
    }
  }
  const len = Math.floor(v / minCost);
  if (len === 0) {
    process.stdout.write('-1\n');
    return;
  }
  let rem = v - len * minCost;
  const res = new Array(len);
  for (let i = 0; i < len; i++) {
    let chosen = minD;
    for (let d = 9; d > minD; d--) {
      if (a[d] - minCost <= rem) {
        chosen = d;
        rem -= a[d] - minCost;
        break;
      }
    }
    res[i] = chosen;
  }
  process.stdout.write(res.join('') + '\n');
}

solve();
