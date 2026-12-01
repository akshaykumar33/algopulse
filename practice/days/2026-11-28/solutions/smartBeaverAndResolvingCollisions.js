const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

function solve() {
  const [h, m, n] = readIntArray();
  const g = gcd(h, m);
  const len = h / g;
  const idx = new Int32Array(h);
  for (let s = 0; s < g; s++) {
    let x = s;
    for (let j = 0; j < len; j++) {
      idx[x] = s * len + j;
      x = (x + m) % h;
    }
  }
  let size = 1;
  while (size < h) size <<= 1;
  const tr = new Int32Array(2 * size);
  for (let i = 0; i < h; i++) tr[size + i] = 1;
  for (let i = size - 1; i > 0; i--) tr[i] = tr[2 * i] + tr[2 * i + 1];
  const upd = (i, v) => {
    i += size;
    tr[i] = v;
    for (i >>= 1; i; i >>= 1) tr[i] = tr[2 * i] + tr[2 * i + 1];
  };
  const find = (node, nl, nr, l, r) => {
    if (nr < l || nl > r || tr[node] === 0) return -1;
    if (nl === nr) return nl;
    const mid = (nl + nr) >> 1;
    const res = find(2 * node, nl, mid, l, r);
    if (res !== -1) return res;
    return find(2 * node + 1, mid + 1, nr, l, r);
  };
  const pos = new Map();
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const parts = readLine().trim().split(/\s+/);
    if (parts[0] === '+') {
      const p = idx[+parts[2]];
      const st = p - (p % len);
      let f = find(1, 0, size - 1, p, st + len - 1);
      if (f === -1) f = find(1, 0, size - 1, st, p - 1);
      ans += (f - p + len) % len;
      upd(f, 0);
      pos.set(parts[1], f);
    } else {
      upd(pos.get(parts[1]), 1);
      pos.delete(parts[1]);
    }
  }
  print(ans);
}

solve();
printAll();
