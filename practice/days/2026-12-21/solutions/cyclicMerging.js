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
    let mx = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      if (v > mx) mx = v;
    }
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const b = a[(i + 1) % n];
      sum += a[i] > b ? a[i] : b;
    }
    out.push(sum - mx);
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
