const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    let [a, b] = readIntArray();
    if (a === b) {
      print(-1);
      continue;
    }

    let ans = Infinity;

    const checkPrime = (p) => {
      let va = 0;
      let vb = 0;
      let pa = 1;
      let pb = 1;
      while (a % p === 0) {
        a /= p;
        va++;
        pa *= p;
      }
      while (b % p === 0) {
        b /= p;
        vb++;
        pb *= p;
      }
      if (va !== vb) {
        const cand = (va < vb ? pa : pb) * p;
        if (cand < ans) ans = cand;
      }
    };

    for (let p = 2; p * p <= a || p * p <= b; p++) {
      if (a % p === 0 || b % p === 0) {
        checkPrime(p);
      }
    }
    if (a > 1) checkPrime(a);
    if (b > 1) checkPrime(b);

    print(ans);
  }
}

solve();
printAll();
