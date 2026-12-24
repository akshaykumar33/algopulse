const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const output = [];
function solve() {
  const n = readInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();

  let size = 1;
  while (size < n) size <<= 1;
  const tree = new Int32Array(size << 1);
  for (let i = 0; i < n - 1; i++) {
    tree[size + i] = a[i + 1] - a[i];
  }
  for (let i = size - 1; i >= 1; i--) {
    const l = tree[i << 1];
    const r = tree[(i << 1) | 1];
    tree[i] = l > r ? l : r;
  }

  function findLast(limit, d) {
    if (limit < 0) return -1;
    let l = size;
    let r = size + limit;
    const lefts = [];
    while (l <= r) {
      if ((l & 1) === 1) {
        if (tree[l] > d) lefts.push(l);
        l++;
      }
      if ((r & 1) === 0) {
        if (tree[r] > d) {
          let node = r;
          while (node < size) {
            const rc = (node << 1) | 1;
            node = tree[rc] > d ? rc : node << 1;
          }
          return node - size;
        }
        r--;
      }
      l >>= 1;
      r >>= 1;
    }
    if (lefts.length === 0) return -1;
    let node = lefts[lefts.length - 1];
    while (node < size) {
      const rc = (node << 1) | 1;
      node = tree[rc] > d ? rc : node << 1;
    }
    return node - size;
  }

  const m = readInt();
  for (let q = 0; q < m; q++) {
    const t = readInt();
    const d = readInt();
    let lo = 0;
    let hi = n - 1;
    let k = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] <= t) {
        k = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    const pos = findLast(k - 1, d);
    output.push(pos + 2);
  }
}

solve();
console.log(output.join('\n'));
