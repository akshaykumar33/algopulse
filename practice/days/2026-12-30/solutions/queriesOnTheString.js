const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextStr = () => data[ptr++];
const nextInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = nextInt();
  const m = nextInt();
  const s = nextStr();
  const digits = new Int32Array(n + 1);
  const pref = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    digits[i] = (s.charCodeAt(i - 1) - 48) % 3;
    pref[i] = (pref[i - 1] + digits[i]) % 3;
  }
  let size = 1;
  while (size < n + 1) size <<= 1;
  const c0 = new Int32Array(size << 1);
  const c1 = new Int32Array(size << 1);
  const c2 = new Int32Array(size << 1);
  const lazy = new Int32Array(size << 1);

  for (let i = 0; i <= n; i++) {
    const r = pref[i];
    const idx = size + i;
    if (r === 0) c0[idx] = 1;
    else if (r === 1) c1[idx] = 1;
    else c2[idx] = 1;
  }
  for (let i = size - 1; i >= 1; i--) {
    const l = i << 1;
    c0[i] = c0[l] + c0[l | 1];
    c1[i] = c1[l] + c1[l | 1];
    c2[i] = c2[l] + c2[l | 1];
  }

  const applyShift = (idx, shift) => {
    if (shift === 0) return;
    const a = c0[idx];
    const b = c1[idx];
    const c = c2[idx];
    if (shift === 1) {
      c0[idx] = c;
      c1[idx] = a;
      c2[idx] = b;
    } else {
      c0[idx] = b;
      c1[idx] = c;
      c2[idx] = a;
    }
    lazy[idx] = (lazy[idx] + shift) % 3;
  };

  const push = (idx) => {
    const lz = lazy[idx];
    if (lz !== 0) {
      applyShift(idx << 1, lz);
      applyShift((idx << 1) | 1, lz);
      lazy[idx] = 0;
    }
  };

  const rangeShift = (node, nl, nr, ql, qr, shift) => {
    if (ql <= nl && nr <= qr) {
      applyShift(node, shift);
      return;
    }
    push(node);
    const mid = (nl + nr) >> 1;
    if (ql <= mid) rangeShift(node << 1, nl, mid, ql, qr, shift);
    if (qr > mid) rangeShift((node << 1) | 1, mid + 1, nr, ql, qr, shift);
    const l = node << 1;
    c0[node] = c0[l] + c0[l | 1];
    c1[node] = c1[l] + c1[l | 1];
    c2[node] = c2[l] + c2[l | 1];
  };

  let q0 = 0;
  let q1 = 0;
  let q2 = 0;
  const rangeQuery = (node, nl, nr, ql, qr) => {
    if (ql <= nl && nr <= qr) {
      q0 += c0[node];
      q1 += c1[node];
      q2 += c2[node];
      return;
    }
    push(node);
    const mid = (nl + nr) >> 1;
    if (ql <= mid) rangeQuery(node << 1, nl, mid, ql, qr);
    if (qr > mid) rangeQuery((node << 1) | 1, mid + 1, nr, ql, qr);
  };

  for (let i = 0; i < m; i++) {
    const type = nextInt();
    if (type === 1) {
      const x = nextInt();
      const y = nextInt() % 3;
      const diff = (y - digits[x] + 3) % 3;
      if (diff !== 0) {
        digits[x] = y;
        rangeShift(1, 0, size - 1, x, n, diff);
      }
    } else {
      const c = nextInt();
      const d = nextInt();
      q0 = 0;
      q1 = 0;
      q2 = 0;
      rangeQuery(1, 0, size - 1, c - 1, d);
      const ans =
        (q0 * (q0 - 1)) / 2 + (q1 * (q1 - 1)) / 2 + (q2 * (q2 - 1)) / 2;
      print(ans);
    }
  }
}

solve();
printAll();
