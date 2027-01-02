const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);
const nextBigInt = () => BigInt(data[idx++]);

const gcd = (a, b) => {
  while (b !== 0n) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
};

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = nextBigInt();
    let g0 = 0n;
    let g1 = 0n;
    for (let i = 0; i < n; i++) {
      if (i % 2 === 0) g0 = gcd(g0, a[i]);
      else g1 = gcd(g1, a[i]);
    }
    let ok0 = true;
    for (let i = 1; i < n; i += 2) {
      if (a[i] % g0 === 0n) {
        ok0 = false;
        break;
      }
    }
    if (ok0) {
      output.push(g0.toString());
      continue;
    }
    let ok1 = true;
    for (let i = 0; i < n; i += 2) {
      if (a[i] % g1 === 0n) {
        ok1 = false;
        break;
      }
    }
    if (ok1) {
      output.push(g1.toString());
    } else {
      output.push('0');
    }
  }
}

solve();
console.log(output.join('\n'));
