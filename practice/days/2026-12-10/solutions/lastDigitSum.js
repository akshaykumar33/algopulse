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

function digitLast(x) {
  let s = 0;
  while (x > 0) {
    const d = x % 10;
    s += (d & 1) ? d : 2 * d;
    x = Math.floor(x / 10);
  }
  return s % 10;
}

function sumUpTo(x) {
  if (x < 0) return 0;
  const q = Math.floor((x + 1) / 10);
  let res = q * 45;
  for (let v = q * 10; v <= x; v++) {
    res += digitLast(v);
  }
  return res;
}

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const a = nextInt();
    const b = nextInt();
    print(sumUpTo(b) - sumUpTo(a - 1));
  }
}

solve();
printAll();
