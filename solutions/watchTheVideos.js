const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  const m = readInt();
  const a = new Float64Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const v = readInt();
    a[i] = v;
    sum += v;
  }
  a.sort();
  let ans = sum + n;
  let l = 0;
  let r = n - 1;
  while (l < r) {
    if (a[l] + a[r] <= m) {
      ans -= 1;
      l++;
      if (l < r) ans -= 1;
      r--;
    } else {
      r--;
    }
  }
  print(ans);
}

solve();
printAll();
