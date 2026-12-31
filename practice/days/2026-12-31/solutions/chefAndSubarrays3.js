const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let val = 0;
  while (pos < len && buf[pos] > 32) {
    val = val * 10 + (buf[pos++] - 48);
  }
  return val;
}

const T = nextInt();
const out = [];
const cnt = new Int32Array(30);

for (let t = 0; t < T; t++) {
  const n = nextInt();
  const k = nextInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  if (k === 0) {
    out.push((n * (n + 1)) / 2);
    continue;
  }
  cnt.fill(0);
  let curOr = 0;
  let l = 0;
  let ans = 0;
  for (let r = 0; r < n; r++) {
    let x = a[r];
    curOr |= x;
    while (x > 0) {
      const bit = 31 - Math.clz32(x & -x);
      cnt[bit]++;
      x &= x - 1;
    }
    while (l <= r && curOr >= k) {
      let y = a[l];
      while (y > 0) {
        const bit = 31 - Math.clz32(y & -y);
        if (--cnt[bit] === 0) curOr ^= 1 << bit;
        y &= y - 1;
      }
      l++;
    }
    ans += l;
  }
  out.push(ans);
}

console.log(out.join('\n'));
