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

function solve() {
  const t = nextInt();
  if (t === null) return;
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < n; i++) b[i] = nextInt();
    let ca1 = 2e9;
    let can = 2e9;
    let cb1 = 2e9;
    let cbn = 2e9;
    for (let i = 0; i < n; i++) {
      const d1 = a[0] > b[i] ? a[0] - b[i] : b[i] - a[0];
      if (d1 < ca1) ca1 = d1;
      const d2 = a[n - 1] > b[i] ? a[n - 1] - b[i] : b[i] - a[n - 1];
      if (d2 < can) can = d2;
      const d3 = b[0] > a[i] ? b[0] - a[i] : a[i] - b[0];
      if (d3 < cb1) cb1 = d3;
      const d4 = b[n - 1] > a[i] ? b[n - 1] - a[i] : a[i] - b[n - 1];
      if (d4 < cbn) cbn = d4;
    }
    const d00 = Math.abs(a[0] - b[0]);
    const d0n = Math.abs(a[0] - b[n - 1]);
    const dn0 = Math.abs(a[n - 1] - b[0]);
    const dnn = Math.abs(a[n - 1] - b[n - 1]);
    let ans = ca1 + can + cb1 + cbn;
    if (d00 + dnn < ans) ans = d00 + dnn;
    if (d0n + dn0 < ans) ans = d0n + dn0;
    if (d00 + can + cbn < ans) ans = d00 + can + cbn;
    if (d0n + can + cb1 < ans) ans = d0n + can + cb1;
    if (dn0 + ca1 + cbn < ans) ans = dn0 + ca1 + cbn;
    if (dnn + ca1 + cb1 < ans) ans = dnn + ca1 + cb1;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
