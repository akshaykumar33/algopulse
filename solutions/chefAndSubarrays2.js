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

const freq = new Int32Array(100001);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let ans = 0;
    const touched = [];
    for (let r = 0; r < k; r++) {
      let cnt = 0;
      let mx = 0;
      touched.length = 0;
      for (let i = r; i < n; i += k) {
        const v = a[i];
        if (freq[v] === 0) touched.push(v);
        const nv = freq[v] + 1;
        freq[v] = nv;
        if (nv > mx) mx = nv;
        cnt++;
      }
      ans += cnt - mx;
      for (let i = 0; i < touched.length; i++) freq[touched[i]] = 0;
    }
    print(ans);
  }
}

solve();
printAll();
