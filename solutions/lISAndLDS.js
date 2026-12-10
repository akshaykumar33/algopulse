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
    const n = nextInt();
    let c1 = 0;
    let c2 = 0;
    for (let i = 0; i < n; i++) {
      const f = nextInt();
      if (f === 1) c1++;
      else c2++;
    }
    print(c2 + ((c1 + 1) >> 1));
  }
}

solve();
printAll();
