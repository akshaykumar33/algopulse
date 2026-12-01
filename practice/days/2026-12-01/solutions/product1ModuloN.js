'use strict';
const fs = require('fs');

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const n = parseInt(fs.readFileSync(0, 'utf-8').trim(), 10);
  const ok = [];
  let prod = 1;
  for (let i = 1; i < n; i++) {
    if (gcd(i, n) === 1) {
      ok.push(i);
      prod = (prod * i) % n;
    }
  }
  if (prod !== 1) {
    const res = [];
    for (let i = 0; i < ok.length; i++) {
      if (ok[i] !== prod) res.push(ok[i]);
    }
    process.stdout.write(res.length + '\n' + res.join(' ') + '\n');
  } else {
    process.stdout.write(ok.length + '\n' + ok.join(' ') + '\n');
  }
}

solve();
