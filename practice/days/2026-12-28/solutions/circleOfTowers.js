const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function readInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  const h = new Int32Array(n);
  for (let i = 0; i < n; i++) h[i] = readInt();

  if (n === 1) {
    print(h[0]);
    return;
  }

  const k = n >> 1;
  const dq = new Int32Array(n + k + 2);
  let head = 0;
  let tail = 0;
  let ans = 0;

  const limit = n + k;
  for (let t = 0; t < limit; t++) {
    const ht = h[t >= n ? t - n : t];
    while (head < tail && t - dq[head] > k) head++;
    if (head < tail) {
      const s = dq[head];
      const hs = h[s >= n ? s - n : s];
      const cand = ht + hs + (t - s);
      if (cand > ans) ans = cand;
    }
    const curVal = ht - t;
    while (head < tail) {
      const back = dq[tail - 1];
      const hb = h[back >= n ? back - n : back];
      if (hb - back <= curVal) tail--;
      else break;
    }
    dq[tail++] = t;
  }

  print(ans);
}

solve();
printAll();
