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
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    const pref = new Float64Array(n + 1);
    for (let i = 1; i <= n; i++) pref[i] = pref[i - 1] + readInt();
    a.sort((x, y) => y - x);
    let ans = 0;
    let k = 0;
    for (let i = 0; i < n; i++) {
      const swords = i + 1;
      while (k < n && pref[k + 1] <= swords) k++;
      const score = a[i] * k;
      if (score > ans) ans = score;
    }
    print(ans);
  }
}

solve();
printAll();
