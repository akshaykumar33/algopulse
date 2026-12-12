const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function readInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let neg = false;
  if (ptr < len && buf.charCodeAt(ptr) === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return neg ? -res : res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    a.sort();
    let ans = 1e18;
    for (let j = 1; j < n - 1; j++) {
      let l = 0;
      let r = n - 1;
      const target = 2 * a[j];
      while (l < j && r > j) {
        const d = a[l] + a[r] - target;
        const ad = d < 0 ? -d : d;
        if (ad < ans) ans = ad;
        if (d === 0) break;
        if (d < 0) l++;
        else r--;
      }
      if (ans === 0) break;
    }
    print(ans);
  }
}

solve();
printAll();
