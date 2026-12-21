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
    const l = nextInt();
    const r = nextInt();
    const p = new Int32Array(n + 1);
    for (let i = 0; i <= n; i++) p[i] = i;
    p[r] = l - 1;
    const res = new Array(n);
    for (let i = 1; i <= n; i++) {
      res[i - 1] = p[i] ^ p[i - 1];
    }
    out.push(res.join(' '));
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
