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

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    let l = 0;
    let curBig = -1;
    let lastBigPos = -1;
    let ans = 0;
    for (let r = 0; r < n; r++) {
      const v = readInt();
      if (v > k) {
        if (curBig === -1) {
          curBig = v;
          lastBigPos = r;
        } else if (v === curBig) {
          lastBigPos = r;
        } else {
          l = lastBigPos + 1;
          curBig = v;
          lastBigPos = r;
        }
      }
      if (curBig !== -1) {
        const curLen = r - l + 1;
        if (curLen > ans) ans = curLen;
      }
    }
    print(ans);
  }
}

solve();
printAll();
