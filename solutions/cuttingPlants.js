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

for (let t = 0; t < T; t++) {
  const n = nextInt();
  const a = new Int32Array(n);
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  let ok = true;
  for (let i = 0; i < n; i++) {
    b[i] = nextInt();
    if (a[i] < b[i]) ok = false;
  }
  if (!ok) {
    out.push(-1);
    continue;
  }
  const dq = new Int32Array(n);
  let head = 0;
  let tail = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const ai = a[i];
    const bi = b[i];
    while (head < tail && dq[head] > ai) head++;
    while (head < tail && dq[tail - 1] < bi) tail--;
    if (ai > bi) {
      if (head === tail || dq[tail - 1] !== bi) {
        dq[tail++] = bi;
        ans++;
      }
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
