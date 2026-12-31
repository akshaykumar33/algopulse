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

const MOD = 1000000007;

function mul(a, b) {
  const ah = a >>> 15;
  const al = a & 32767;
  return ((((ah * b) % MOD) * 32768) + al * b) % MOD;
}

const n = nextInt();
const q = nextInt();
const arr = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) arr[i] = nextInt() % MOD;

let size = 1;
while (size < n) size <<= 1;
const tree = new Int32Array(size << 1);
const lazyA = new Int32Array(size << 1);
const lazyB = new Int32Array(size << 1);
lazyA.fill(1);

for (let i = 1; i <= n; i++) tree[size + i - 1] = arr[i];
for (let i = size - 1; i >= 1; i--) {
  let s = tree[i << 1] + tree[(i << 1) | 1];
  if (s >= MOD) s -= MOD;
  tree[i] = s;
}

function applyNode(idx, nodeLen, a, b) {
  let ns = mul(tree[idx], a) + mul(b, nodeLen);
  if (ns >= MOD) ns -= MOD;
  tree[idx] = ns;
  lazyA[idx] = mul(lazyA[idx], a);
  let nb = mul(lazyB[idx], a) + b;
  if (nb >= MOD) nb -= MOD;
  lazyB[idx] = nb;
}

function push(idx, nodeLen) {
  const a = lazyA[idx];
  const b = lazyB[idx];
  if (a !== 1 || b !== 0) {
    const half = nodeLen >> 1;
    applyNode(idx << 1, half, a, b);
    applyNode((idx << 1) | 1, half, a, b);
    lazyA[idx] = 1;
    lazyB[idx] = 0;
  }
}

function update(idx, l, r, ql, qr, a, b) {
  if (ql <= l && r <= qr) {
    applyNode(idx, r - l + 1, a, b);
    return;
  }
  push(idx, r - l + 1);
  const mid = (l + r) >> 1;
  if (ql <= mid) update(idx << 1, l, mid, ql, qr, a, b);
  if (qr > mid) update((idx << 1) | 1, mid + 1, r, ql, qr, a, b);
  let s = tree[idx << 1] + tree[(idx << 1) | 1];
  if (s >= MOD) s -= MOD;
  tree[idx] = s;
}

function query(idx, l, r, ql, qr) {
  if (ql <= l && r <= qr) return tree[idx];
  push(idx, r - l + 1);
  const mid = (l + r) >> 1;
  let res = 0;
  if (ql <= mid) {
    res += query(idx << 1, l, mid, ql, qr);
    if (res >= MOD) res -= MOD;
  }
  if (qr > mid) {
    res += query((idx << 1) | 1, mid + 1, r, ql, qr);
    if (res >= MOD) res -= MOD;
  }
  return res;
}

const out = [];
for (let i = 0; i < q; i++) {
  const type = nextInt();
  const x = nextInt();
  const y = nextInt();
  if (type === 1) {
    const v = nextInt() % MOD;
    update(1, 1, size, x, y, 1, v);
  } else if (type === 2) {
    const v = nextInt() % MOD;
    update(1, 1, size, x, y, v, 0);
  } else if (type === 3) {
    const v = nextInt() % MOD;
    update(1, 1, size, x, y, 0, v);
  } else {
    out.push(query(1, 1, size, x, y));
  }
}

console.log(out.join('\n'));
