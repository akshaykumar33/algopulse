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

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const d = n - k;
    if (d <= 0) {
      print('-1 -1');
    } else if (d <= 30) {
      let ra = -1;
      let rb = -1;
      for (let a = n; a >= k + 1 && ra === -1; a--) {
        for (let b = 1; b <= a - k; b++) {
          const g = gcd(a, b);
          const lcm = (a / g) * b;
          if (lcm - g >= 2 * k) {
            ra = a;
            rb = b;
            break;
          }
        }
      }
      print(ra + ' ' + rb);
    } else {
      let ansB = -1;
      for (let b = 2; b <= 29; b++) {
        if (gcd(n, b) === 1) {
          ansB = b;
          break;
        }
      }
      print(n + ' ' + ansB);
    }
  }
}

solve();
printAll();
