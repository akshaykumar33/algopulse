const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

const MAXP = 31623;
const isComp = new Uint8Array(MAXP + 1);
const primes = [];
for (let i = 2; i <= MAXP; i++) {
  if (isComp[i] === 0) {
    primes.push(i);
    for (let j = i * i; j <= MAXP; j += i) {
      isComp[j] = 1;
    }
  }
}

function countOmega(x) {
  let cnt = 0;
  for (let i = 0; i < primes.length; i++) {
    const p = primes[i];
    if (p * p > x) break;
    while (x % p === 0) {
      x = (x / p) | 0;
      cnt++;
    }
  }
  if (x > 1) cnt++;
  return cnt;
}

function solve() {
  if (buf.length === 0) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const a = nextInt();
    const b = nextInt();
    const k = nextInt();
    if (k === 1) {
      out.push(a !== b && (a % b === 0 || b % a === 0) ? 'YES' : 'NO');
    } else if (k > 60) {
      out.push('NO');
    } else {
      const total = countOmega(a) + countOmega(b);
      out.push(k <= total ? 'YES' : 'NO');
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
