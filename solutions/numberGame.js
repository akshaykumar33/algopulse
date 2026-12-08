const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function isPrime(x) {
  if (x < 2) return false;
  for (let d = 2; d * d <= x; d++) {
    if (x % d === 0) return false;
  }
  return true;
}

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    let lose = false;
    if (n === 1) lose = true;
    else if (n > 2 && (n & (n - 1)) === 0) lose = true;
    else if (n > 2 && n % 2 === 0 && (n / 2) % 2 === 1 && isPrime(n / 2)) lose = true;
    out.push(lose ? 'FastestFinger' : 'Ashishgup');
  }
  console.log(out.join('\n'));
}

solve();
