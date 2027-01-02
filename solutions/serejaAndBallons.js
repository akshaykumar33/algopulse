const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let neg = false;
  if (idx < len && data.charCodeAt(idx) === 45) {
    neg = true;
    idx++;
  }
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return neg ? -num : num;
}

const INF = 1e9;
const out = [];

function solve() {
  const n = nextInt();
  const m = nextInt();
  const a = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) a[i] = nextInt();

  const lists = new Array(n + 1);
  for (let i = 1; i <= n; i++) lists[i] = [];
  for (let i = 0; i < m; i++) {
    const l = nextInt();
    const r = nextInt();
    lists[l].push(r);
  }
  for (let i = 1; i <= n; i++) {
    if (lists[i].length > 1) lists[i].sort((x, y) => x - y);
  }
  const ptr = new Int32Array(n + 1);

  let size = 1;
  while (size < n) size <<= 1;
  const seg = new Int32Array(size << 1);
  seg.fill(INF);
  for (let i = 1; i <= n; i++) {
    if (lists[i].length > 0) seg[size + i - 1] = lists[i][0];
  }
  for (let i = size - 1; i >= 1; i--) {
    const l = seg[i << 1];
    const r = seg[(i << 1) | 1];
    seg[i] = l < r ? l : r;
  }

  let ans = 0;
  function collect(node, nl, nr, ql, qr, maxR) {
    if (seg[node] > maxR || nl > qr || nr < ql) return;
    if (nl === nr) {
      const lst = lists[nl];
      let p = ptr[nl];
      const ll = lst.length;
      while (p < ll && lst[p] <= maxR) {
        p++;
        ans++;
      }
      ptr[nl] = p;
      seg[node] = p < ll ? lst[p] : INF;
      return;
    }
    const mid = (nl + nr) >> 1;
    const lc = node << 1;
    const rc = lc | 1;
    if (ql <= mid && seg[lc] <= maxR) collect(lc, nl, mid, ql, qr, maxR);
    if (qr > mid && seg[rc] <= maxR) collect(rc, mid + 1, nr, ql, qr, maxR);
    seg[node] = seg[lc] < seg[rc] ? seg[lc] : seg[rc];
  }

  const leftEnd = new Int32Array(n + 2);
  const rightEnd = new Int32Array(n + 2);

  const k = nextInt();
  for (let i = 0; i < k; i++) {
    const x = nextInt();
    const y = x + ans;
    a[y]--;
    if (a[y] === 0) {
      const L = y > 1 && a[y - 1] === 0 ? leftEnd[y - 1] : y;
      const R = y < n && a[y + 1] === 0 ? rightEnd[y + 1] : y;
      rightEnd[L] = R;
      leftEnd[R] = L;
      collect(1, 1, size, L, y, R);
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
