const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < len && buf[pos] > 32) {
    res = res * 10 + (buf[pos++] - 48);
  }
  return res;
}

const output = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const b = new Int32Array(n - 1);
    for (let i = 0; i < n - 1; i++) {
      nextInt();
      nextInt();
      b[i] = nextInt();
    }
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();

    b.sort();
    a.sort();

    const r = new Int32Array(n);
    for (let i = 0; i < n - 1; i++) r[i] = b[i];
    r[n - 1] = b[n - 2];

    let matched = 0;
    let j = 0;
    for (let i = 0; i < n; i++) {
      while (j < n && a[j] < r[i]) j++;
      if (j === n) break;
      matched++;
      j++;
    }
    output.push(n - matched);
  }
  console.log(output.join('\n'));
}

solve();
