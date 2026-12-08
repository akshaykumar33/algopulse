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
    let prev = nextInt();
    let base = 0;
    let mn = 1000000007;
    let mx = -1;
    for (let i = 1; i < n; i++) {
      const cur = nextInt();
      if (prev !== -1 && cur !== -1) {
        const d = prev > cur ? prev - cur : cur - prev;
        if (d > base) base = d;
      } else if (prev !== -1) {
        if (prev < mn) mn = prev;
        if (prev > mx) mx = prev;
      } else if (cur !== -1) {
        if (cur < mn) mn = cur;
        if (cur > mx) mx = cur;
      }
      prev = cur;
    }
    if (mx === -1) {
      out.push(base + ' 0');
    } else {
      const k = Math.floor((mn + mx) / 2);
      const d = Math.floor((mx - mn + 1) / 2);
      const ans = base > d ? base : d;
      out.push(ans + ' ' + k);
    }
  }
  console.log(out.join('\n'));
}

solve();
