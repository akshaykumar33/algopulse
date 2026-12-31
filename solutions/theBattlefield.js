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

const MOD = 30041975;
const MAXN = 2000;
const STRIDE = MAXN + 1;
const suf = new Int32Array((MAXN + 1) * STRIDE);

let cur = new Int32Array(STRIDE);
let nxt = new Int32Array(STRIDE);
cur[1] = 2;

for (let n = 3; n <= MAXN; n++) {
  nxt.fill(0);
  const maxK = n - 1;
  for (let k = 1; k <= maxK; k++) {
    let val = k * cur[k] + 2 * cur[k - 1];
    if (k >= 2) val += (n - k) * cur[k - 2];
    nxt[k] = val % MOD;
  }
  const tmp = cur;
  cur = nxt;
  nxt = tmp;

  const base = n * STRIDE;
  let running = 0;
  for (let k = maxK; k >= 1; k--) {
    running += cur[k];
    if (running >= MOD) running -= MOD;
    suf[base + k] = running;
  }
}

const T = nextInt();
const out = new Array(T);
for (let t = 0; t < T; t++) {
  const n = nextInt();
  const k = nextInt();
  out[t] = suf[n * STRIDE + k + 1];
}

console.log(out.join('\n'));
