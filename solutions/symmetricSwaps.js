const fs = require('fs');
const buf = fs.readFileSync(0);
const len = buf.length;
let ptr = 0;

function readInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

const SHIFT = 262144;
const out = [];
const T = readInt();

for (let t = 0; t < T; t++) {
  const n = readInt();
  const m = n * 2;
  const arr = new Float64Array(m);
  for (let i = 0; i < n; i++) {
    arr[i] = readInt() * SHIFT + i;
  }
  for (let i = 0; i < n; i++) {
    arr[n + i] = readInt() * SHIFT + i;
  }
  arr.sort();

  const cnt = new Int32Array(n);
  let covered = 0;
  let l = 0;
  let ans = 2e9;

  for (let r = 0; r < m; r++) {
    const pr = arr[r];
    const ir = pr % SHIFT;
    if (cnt[ir] === 0) covered++;
    cnt[ir]++;

    while (covered === n) {
      const pl = arr[l];
      const diff = Math.floor(pr / SHIFT) - Math.floor(pl / SHIFT);
      if (diff < ans) ans = diff;
      const il = pl % SHIFT;
      cnt[il]--;
      if (cnt[il] === 0) covered--;
      l++;
    }
  }

  out.push(ans);
}

console.log(out.join('\n'));
