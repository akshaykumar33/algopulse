const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    if (k > 50000) {
      print(-1);
      continue;
    }
    const minSum = (k * (k + 1)) / 2;
    if (minSum > n) {
      print(-1);
      continue;
    }
    const lim = Math.floor(n / minSum);
    let ans = 1;
    for (let d = 1; d * d <= n; d++) {
      if (n % d === 0) {
        if (d <= lim && d > ans) ans = d;
        const other = n / d;
        if (other <= lim && other > ans) ans = other;
      }
    }
    print(ans);
  }
}

solve();
printAll();
