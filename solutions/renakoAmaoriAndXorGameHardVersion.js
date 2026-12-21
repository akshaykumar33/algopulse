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
    for (let i = 0; i < n; i++) a[i] = nextInt();
    let x = 0;
    const d = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const b = nextInt();
      d[i] = a[i] ^ b;
      x ^= d[i];
    }
    if (x === 0) {
      out.push('Tie');
      continue;
    }
    const msb = 1 << (31 - Math.clz32(x));
    let last = -1;
    for (let i = n - 1; i >= 0; i--) {
      if ((d[i] & msb) !== 0) {
        last = i + 1;
        break;
      }
    }
    out.push(last % 2 === 1 ? 'Ajisai' : 'Mai');
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
