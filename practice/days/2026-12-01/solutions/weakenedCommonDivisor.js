'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;

  function readInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let res = 0;
    while (ptr < len && buf[ptr] > 32) {
      res = res * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return res;
  }

  const n = readInt();
  const a = new Float64Array(n);
  const b = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = readInt();
    b[i] = readInt();
  }

  const primes = [];
  const seen = new Set();

  function factorize(x) {
    let v = x;
    for (let d = 2; d * d <= v; d++) {
      if (v % d === 0) {
        if (!seen.has(d)) {
          seen.add(d);
          primes.push(d);
        }
        while (v % d === 0) v = Math.floor(v / d);
      }
    }
    if (v > 1 && !seen.has(v)) {
      seen.add(v);
      primes.push(v);
    }
  }

  factorize(a[0]);
  factorize(b[0]);

  let ans = -1;
  for (let j = 0; j < primes.length; j++) {
    const p = primes[j];
    let ok = true;
    for (let i = 1; i < n; i++) {
      if (a[i] % p !== 0 && b[i] % p !== 0) {
        ok = false;
        break;
      }
    }
    if (ok) {
      ans = p;
      break;
    }
  }

  process.stdout.write(ans + '\n');
}

solve();
