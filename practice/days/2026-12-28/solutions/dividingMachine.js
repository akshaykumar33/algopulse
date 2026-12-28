const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function readInt() {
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

const MAXA = 1000000;
const lpf = new Int32Array(MAXA + 1);
lpf[1] = 1;
for (let i = 2; i <= MAXA; i++) {
  if (lpf[i] === 0) {
    lpf[i] = i;
    if (i <= 1000) {
      for (let j = i * i; j <= MAXA; j += i) {
        if (lpf[j] === 0) lpf[j] = i;
      }
    }
  }
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    let sz = 1;
    while (sz < n) sz <<= 1;
    const seg = new Int32Array(sz << 1);
    const arr = new Int32Array(n + 1);
    const parent = new Int32Array(n + 2);
    for (let i = 1; i <= n; i++) {
      const v = readInt();
      arr[i] = v;
      seg[sz + i - 1] = lpf[v];
      parent[i] = v === 1 ? i + 1 : i;
    }
    parent[n + 1] = n + 1;
    for (let i = sz - 1; i >= 1; i--) {
      const a = seg[i << 1];
      const b = seg[(i << 1) | 1];
      seg[i] = a > b ? a : b;
    }

    function find(x) {
      let r = x;
      while (parent[r] !== r) r = parent[r];
      while (parent[x] !== r) {
        const nxt = parent[x];
        parent[x] = r;
        x = nxt;
      }
      return r;
    }

    const ans = [];
    for (let q = 0; q < m; q++) {
      const type = readInt();
      const L = readInt();
      const R = readInt();
      if (type === 0) {
        let i = find(L);
        while (i <= R) {
          const nv = (arr[i] / lpf[arr[i]]) | 0;
          arr[i] = nv;
          let idx = sz + i - 1;
          seg[idx] = lpf[nv];
          for (idx >>= 1; idx >= 1; idx >>= 1) {
            const a = seg[idx << 1];
            const b = seg[(idx << 1) | 1];
            seg[idx] = a > b ? a : b;
          }
          if (nv === 1) parent[i] = i + 1;
          i = find(i + 1);
        }
      } else {
        let l = sz + L - 1;
        let r = sz + R - 1;
        let res = 1;
        while (l <= r) {
          if ((l & 1) === 1) {
            if (seg[l] > res) res = seg[l];
            l++;
          }
          if ((r & 1) === 0) {
            if (seg[r] > res) res = seg[r];
            r--;
          }
          l >>= 1;
          r >>= 1;
        }
        ans.push(res);
      }
    }
    print(ans.join(' '));
  }
}

solve();
printAll();
