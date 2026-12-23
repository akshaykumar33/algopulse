const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a / gcd(a, b)) * b;

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = new Array(n);
    let L = 1;
    for (let i = 0; i < n; i++) {
      k[i] = nextInt();
      L = lcm(L, k[i]);
    }
    const x = new Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      x[i] = L / k[i];
      sum += x[i];
    }
    if (sum < L) {
      out.push(x.join(' '));
    } else {
      out.push(-1);
    }
  }
}

solve();
console.log(out.join('\n'));
