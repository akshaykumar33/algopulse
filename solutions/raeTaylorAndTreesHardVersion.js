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
    const stk = new Int32Array(n);
    let top = 0;
    const eu = new Int32Array(n - 1);
    const ev = new Int32Array(n - 1);
    let ec = 0;

    for (let i = 0; i < n; i++) {
      const x = nextInt();
      let mn = x;
      while (top > 0 && stk[top - 1] < x) {
        const m = stk[--top];
        eu[ec] = m;
        ev[ec] = x;
        ec++;
        if (m < mn) mn = m;
      }
      stk[top++] = mn;
    }

    if (top !== 1) {
      out.push('No');
    } else {
      out.push('Yes');
      for (let i = 0; i < ec; i++) {
        out.push(eu[i] + ' ' + ev[i]);
      }
    }
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
