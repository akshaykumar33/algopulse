const fs = require('fs');
const buf = fs.readFileSync(0);
const len = buf.length;
let ptr = 0;

const nextInt = () => {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  if (ptr >= len) return null;
  let neg = false;
  if (buf[ptr] === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len && buf[ptr] > 32) {
    res = res * 10 + (buf[ptr++] - 48);
  }
  return neg ? -res : res;
};

const gcd = (a, b) => {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
};

function solve() {
  const t = nextInt();
  if (t === null) return;
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = nextInt();
    const b = nextInt();
    const g = gcd(a, b);
    const r = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      r[i] = nextInt() % g;
    }
    r.sort();
    let ans = r[n - 1] - r[0];
    for (let i = 0; i + 1 < n; i++) {
      const cand = r[i] + g - r[i + 1];
      if (cand < ans) ans = cand;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
