const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAXP = 120000;
const isComp = new Uint8Array(MAXP + 1);
const primes = [];
for (let i = 2; i <= MAXP; i++) {
  if (!isComp[i]) {
    primes.push(i);
    if (i * i <= MAXP) {
      for (let j = i * i; j <= MAXP; j += i) isComp[j] = 1;
    }
  }
}

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const res = new Int32Array(n);
    let idx = 0;
    let rem = n;
    if (rem & 1) {
      res[idx++] = 1;
      rem--;
    }
    let pi = 0;
    while (rem > 0) {
      const p = primes[pi++];
      res[idx++] = p;
      res[idx++] = p;
      rem -= 2;
    }
    print(res.join(' '));
  }
}

solve();
printAll();
