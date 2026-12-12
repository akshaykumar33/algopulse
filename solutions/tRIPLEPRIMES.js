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
  const MAX = 100000;
  const isPrime = new Uint8Array(MAX + 1);
  isPrime.fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;
  for (let i = 2; i * i <= MAX; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= MAX; j += i) isPrime[j] = 0;
    }
  }
  const primes = [];
  for (let i = 3; i <= MAX; i += 2) {
    if (isPrime[i]) primes.push(i);
  }
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = n - 4;
    if (m < 34) {
      print('NO');
      continue;
    }
    let ok = false;
    for (let i = 0; i < primes.length; i++) {
      const b = primes[i];
      const b2 = b * b;
      if (b2 * 2 >= m) break;
      const rem = m - b2;
      const c = Math.round(Math.sqrt(rem));
      if (c * c === rem && c > b && isPrime[c]) {
        ok = true;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
