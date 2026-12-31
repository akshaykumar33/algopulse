const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const gcd = (a, b) => {
  while (b !== 0) {
    const tmp = a % b;
    a = b;
    b = tmp;
  }
  return a;
};

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      total += v;
    }
    let pref = 0;
    let ans = 0;
    for (let i = 0; i < n - 1; i++) {
      pref += a[i];
      const g = gcd(pref, total - pref);
      if (g > ans) ans = g;
    }
    print(ans);
  }
}

solve();
printAll();
