const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const t = readInt();
  const tree = new Int32Array(400005);
  const a = new Int32Array(200005);

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const q = readInt();
    for (let i = 0; i < n; i++) a[i] = readInt();

    const sz = n - 1;
    if (sz > 0) {
      for (let i = 0; i < sz; i++) {
        tree[sz + i] = Math.abs(a[i + 1] - a[i]);
      }
      for (let i = sz - 1; i >= 1; i--) {
        tree[i] = gcd(tree[i << 1], tree[(i << 1) | 1]);
      }
    }

    const ans = new Int32Array(q);
    for (let qi = 0; qi < q; qi++) {
      let l = readInt() - 1;
      let r = readInt() - 1;
      if (l === r) {
        ans[qi] = 0;
        continue;
      }
      l += sz;
      r += sz;
      let res = 0;
      while (l < r) {
        if (l & 1) res = gcd(res, tree[l++]);
        if (r & 1) res = gcd(res, tree[--r]);
        l >>= 1;
        r >>= 1;
      }
      ans[qi] = res;
    }
    print(ans.join(' '));
  }
}

solve();
printAll();
