const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const MAXA = 1000000;
const spf = new Int32Array(MAXA + 1);
for (let i = 2; i <= MAXA; i++) {
  if (spf[i] === 0) {
    spf[i] = i;
    if (i <= 1000) {
      for (let j = i * i; j <= MAXA; j += i) {
        if (spf[j] === 0) spf[j] = i;
      }
    }
  }
}

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    let sorted = true;
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      if (i > 0 && a[i] < a[i - 1]) sorted = false;
    }
    if (sorted) {
      out.push('Bob');
      continue;
    }

    let aliceWins = false;
    let prevBase = 0;
    for (let i = 0; i < n; i++) {
      const x = a[i];
      if (x === 1) {
        if (1 < prevBase) {
          aliceWins = true;
          break;
        }
        prevBase = 1;
        continue;
      }
      const p = spf[x];
      let tmp = x;
      while (tmp % p === 0) tmp /= p;
      if (tmp > 1) {
        aliceWins = true;
        break;
      }
      if (p < prevBase) {
        aliceWins = true;
        break;
      }
      prevBase = p;
    }

    out.push(aliceWins ? 'Alice' : 'Bob');
  }
}

solve();
console.log(out.join('\n'));
