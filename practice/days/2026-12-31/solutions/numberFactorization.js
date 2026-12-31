const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    let n = readInt();
    const primes = [];
    const exps = [];
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) {
        let e = 0;
        while (n % d === 0) {
          n /= d;
          e++;
        }
        primes.push(d);
        exps.push(e);
      }
    }
    if (n > 1) {
      primes.push(n);
      exps.push(1);
    }

    let ans = 0;
    while (true) {
      let minE = Infinity;
      let prod = 1;
      for (let i = 0; i < primes.length; i++) {
        if (exps[i] > 0) {
          prod *= primes[i];
          if (exps[i] < minE) minE = exps[i];
        }
      }
      if (minE === Infinity) break;
      ans += prod * minE;
      for (let i = 0; i < primes.length; i++) {
        if (exps[i] > 0) exps[i] -= minE;
      }
    }
    print(ans);
  }
}

solve();
printAll();
