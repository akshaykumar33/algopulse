const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

function solve() {
  const n = nextInt();
  const q = nextInt();
  let size = 1;
  while (size < n) size <<= 1;
  const seg = new Int32Array(size << 1);
  const lazy = new Uint8Array(size << 1);
  const out = [];

  function flipRange(node, nl, nr, ql, qr) {
    if (ql <= nl && nr <= qr) {
      seg[node] = (nr - nl + 1) - seg[node];
      lazy[node] ^= 1;
      return;
    }
    const mid = (nl + nr) >> 1;
    const lc = node << 1;
    const rc = lc | 1;
    if (lazy[node]) {
      seg[lc] = (mid - nl + 1) - seg[lc];
      lazy[lc] ^= 1;
      seg[rc] = (nr - mid) - seg[rc];
      lazy[rc] ^= 1;
      lazy[node] = 0;
    }
    if (ql <= mid) flipRange(lc, nl, mid, ql, qr);
    if (qr > mid) flipRange(rc, mid + 1, nr, ql, qr);
    seg[node] = seg[lc] + seg[rc];
  }

  function queryRange(node, nl, nr, ql, qr) {
    if (ql <= nl && nr <= qr) return seg[node];
    const mid = (nl + nr) >> 1;
    const lc = node << 1;
    const rc = lc | 1;
    if (lazy[node]) {
      seg[lc] = (mid - nl + 1) - seg[lc];
      lazy[lc] ^= 1;
      seg[rc] = (nr - mid) - seg[rc];
      lazy[rc] ^= 1;
      lazy[node] = 0;
    }
    let res = 0;
    if (ql <= mid) res += queryRange(lc, nl, mid, ql, qr);
    if (qr > mid) res += queryRange(rc, mid + 1, nr, ql, qr);
    return res;
  }

  for (let i = 0; i < q; i++) {
    const type = nextInt();
    const a = nextInt();
    const b = nextInt();
    if (type === 0) {
      flipRange(1, 0, n - 1, a, b);
    } else {
      out.push(queryRange(1, 0, n - 1, a, b));
    }
  }
  console.log(out.join('\n'));
}

solve();
