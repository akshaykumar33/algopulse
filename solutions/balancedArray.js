const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007n;

function modPow(base, exp) {
  let res = 1n;
  let b = BigInt(base) % MOD;
  let e = BigInt(exp);
  while (e > 0n) {
    if (e & 1n) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return res;
}

function solve() {
  const MAXP = 32000;
  const isPrime = new Uint8Array(MAXP + 1);
  isPrime.fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;
  const primes = [];
  for (let i = 2; i <= MAXP; i++) {
    if (isPrime[i]) {
      primes.push(i);
      if (i * i <= MAXP) {
        for (let j = i * i; j <= MAXP; j += i) isPrime[j] = 0;
      }
    }
  }

  const n = readInt();
  const counts = new Map();
  for (let i = 0; i < n; i++) {
    let x = readInt();
    for (let j = 0; j < primes.length; j++) {
      const p = primes[j];
      if (p * p > x) break;
      if (x % p === 0) {
        let c = 0;
        while (x % p === 0) {
          x /= p;
          c++;
        }
        counts.set(p, (counts.get(p) || 0) + c);
      }
    }
    if (x > 1) {
      counts.set(x, (counts.get(x) || 0) + 1);
    }
  }

  let ok = true;
  for (const c of counts.values()) {
    if (c % n !== 0) {
      ok = false;
      break;
    }
  }
  if (ok) {
    print('justdoit');
    return;
  }

  const m = n + 1;
  let ans = 1n;
  for (const [p, c] of counts.entries()) {
    const r = c % m;
    if (r !== 0) {
      ans = (ans * modPow(p, m - r)) % MOD;
    }
  }
  print(ans.toString());
}

solve();
printAll();
