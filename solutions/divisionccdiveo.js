const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let sign = 1;
  if (pos < len && input.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res * sign;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function buildPrimes(limit) {
  const isComp = new Uint8Array(limit + 1);
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (!isComp[i]) {
      primes.push(i);
      if (i * i <= limit) {
        for (let j = i * i; j <= limit; j += i) isComp[j] = 1;
      }
    }
  }
  return new Int32Array(primes);
}

function solve() {
  if (len === 0) return;
  const primes = buildPrimes(31623);
  const pLen = primes.length;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    let n = nextInt();
    const a = nextInt();
    const b = nextInt();
    let e = 0;
    while ((n & 1) === 0) {
      e++;
      n >>>= 1;
    }
    let o = 0;
    for (let i = 1; i < pLen; i++) {
      const p = primes[i];
      if (p * p > n) break;
      while (n % p === 0) {
        o++;
        n = (n / p) | 0;
      }
    }
    if (n > 1) o++;
    if (e === 0) {
      print(b >= 0 ? o * b : b);
    } else {
      const evenPts = a >= 0 ? e * a : a;
      const oddPts = b >= 0 ? o * b : 0;
      print(evenPts + oddPts);
    }
  }
}

solve();
printAll();
