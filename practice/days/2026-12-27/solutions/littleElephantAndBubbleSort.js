const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const d = readInt();
    const b = new Float64Array(n);
    const p = new Float64Array(n);
    const vals = new Float64Array(2 * n);
    for (let i = 0; i < n; i++) {
      const v = readInt();
      b[i] = v;
      vals[2 * i] = v;
      vals[2 * i + 1] = v + d;
    }
    for (let i = 0; i < n; i++) {
      p[i] = readInt() / 100;
    }
    vals.sort();
    const uniq = [];
    for (let i = 0; i < vals.length; i++) {
      if (i === 0 || vals[i] !== vals[i - 1]) uniq.push(vals[i]);
    }
    const m = uniq.length;
    function lowerBound(x) {
      let lo = 0;
      let hi = m - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (uniq[mid] < x) lo = mid + 1;
        else hi = mid;
      }
      return lo + 1;
    }
    const bit = new Float64Array(m + 1);
    function add(idx, val) {
      for (; idx <= m; idx += idx & -idx) bit[idx] += val;
    }
    function sum(idx) {
      let s = 0;
      for (; idx > 0; idx -= idx & -idx) s += bit[idx];
      return s;
    }
    let ans = 0;
    let total = 0;
    for (let i = 0; i < n; i++) {
      const pi = p[i];
      const qi = 1 - pi;
      const i1 = lowerBound(b[i]);
      const i2 = lowerBound(b[i] + d);
      ans += qi * (total - sum(i1)) + pi * (total - sum(i2));
      add(i1, qi);
      add(i2, pi);
      total += 1;
    }
    print(ans.toFixed(4));
  }
}

solve();
printAll();
