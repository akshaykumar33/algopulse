const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const q = nextInt();
    const sz = 4 * n + 5;
    const sum = new Int32Array(sz);
    const last0 = new Int32Array(sz);
    const lazy = new Int8Array(sz).fill(-1);

    function build(node, l, r) {
      sum[node] = 0;
      last0[node] = r;
      if (l === r) return;
      const mid = (l + r) >> 1;
      build(node << 1, l, mid);
      build((node << 1) | 1, mid + 1, r);
    }

    function apply(node, l, r, val) {
      lazy[node] = val;
      if (val === 0) {
        sum[node] = 0;
        last0[node] = r;
      } else {
        sum[node] = r - l + 1;
        last0[node] = 0;
      }
    }

    function push(node, l, r) {
      const lz = lazy[node];
      if (lz !== -1) {
        const mid = (l + r) >> 1;
        apply(node << 1, l, mid, lz);
        apply((node << 1) | 1, mid + 1, r, lz);
        lazy[node] = -1;
      }
    }

    function update(node, l, r, ql, qr, val) {
      if (ql <= l && r <= qr) {
        apply(node, l, r, val);
        return;
      }
      push(node, l, r);
      const mid = (l + r) >> 1;
      if (ql <= mid) update(node << 1, l, mid, ql, qr, val);
      if (qr > mid) update((node << 1) | 1, mid + 1, r, ql, qr, val);
      sum[node] = sum[node << 1] + sum[(node << 1) | 1];
      const r0 = last0[(node << 1) | 1];
      last0[node] = r0 !== 0 ? r0 : last0[node << 1];
    }

    build(1, 1, n);

    for (let qi = 0; qi < q; qi++) {
      const type = nextInt();
      if (type === 0 || type === 1) {
        const l = nextInt();
        const r = nextInt();
        update(1, 1, n, l, r, type);
      } else {
        const c = sum[1];
        if (c === 0) {
          update(1, 1, n, 1, n, 0);
        } else if (c === n) {
          update(1, 1, n, 1, n, 1);
        } else {
          update(1, 1, n, 1, n - c, 0);
          update(1, 1, n, n - c + 1, n, 1);
        }
      }
      const l0 = last0[1];
      print(l0 === 0 ? 1 : sum[1] - (n - l0) + 1);
    }
  }
}

solve();
printAll();
