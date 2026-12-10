const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const l = nextInt();
    const r = nextInt();
    const n = r - l + 1;
    if (n % 2 === 1 && l % 2 === 0) {
      print(-1);
      continue;
    }
    const res = new Array(n);
    let idx = 0;
    let cur = l;
    if (n % 2 === 1) {
      res[idx++] = cur + 2;
      res[idx++] = cur;
      res[idx++] = cur + 1;
      cur += 3;
    }
    while (cur <= r) {
      res[idx++] = cur + 1;
      res[idx++] = cur;
      cur += 2;
    }
    print(res.join(' '));
  }
}

solve();
printAll();
