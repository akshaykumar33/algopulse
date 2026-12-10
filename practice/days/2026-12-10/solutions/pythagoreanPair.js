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

const MAXV = 200000;
const pa = new Int32Array(MAXV + 1).fill(-1);
const pb = new Int32Array(MAXV + 1).fill(-1);
for (let a = 0; a * a <= MAXV; a++) {
  const a2 = a * a;
  for (let b = a; a2 + b * b <= MAXV; b++) {
    const s = a2 + b * b;
    pa[s] = a;
    pb[s] = b;
  }
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    let n = nextInt();
    let e = 0;
    while (n % 2 === 0) {
      n /= 2;
      e++;
    }
    const q = Math.floor(e / 2);
    if (e % 2 === 1) n *= 2;
    if (n > MAXV || pa[n] === -1) {
      print(-1);
    } else {
      const mult = 2 ** q;
      print(`${pb[n] * mult} ${pa[n] * mult}`);
    }
  }
}

solve();
printAll();
