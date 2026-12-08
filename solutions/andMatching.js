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
    const k = nextInt();
    if (k === n - 1 && n === 4) {
      out.push('-1');
      continue;
    }
    const mate = new Int32Array(n);
    const mask = n - 1;
    for (let x = 0; x < n; x++) {
      mate[x] = mask ^ x;
    }
    if (k > 0 && k < mask) {
      const ck = mask ^ k;
      mate[0] = ck;
      mate[ck] = 0;
      mate[k] = mask;
      mate[mask] = k;
    } else if (k === mask) {
      mate[mask] = mask - 1;
      mate[mask - 1] = mask;
      mate[1] = 3;
      mate[3] = 1;
      mate[0] = n - 4;
      mate[n - 4] = 0;
    }
    for (let x = 0; x < n; x++) {
      if (x < mate[x]) {
        out.push(x + ' ' + mate[x]);
      }
    }
  }
  console.log(out.join('\n'));
}

solve();
