const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 676767677;

function countDivisors(n) {
  let cnt = 0;
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      cnt++;
      if (i * i !== n) cnt++;
    }
  }
  return cnt;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const x = readInt();
    const y = readInt();
    const diff = Math.abs(x - y);
    const ans = diff === 0 ? 1 : countDivisors(diff) % MOD;
    print(ans);
    const arr = [];
    if (x >= y) {
      for (let i = 0; i < x; i++) arr.push('1');
      for (let i = 0; i < y; i++) arr.push('-1');
    } else {
      for (let i = 0; i < y; i++) arr.push('-1');
      for (let i = 0; i < x; i++) arr.push('1');
    }
    print(arr.join(' '));
  }
}

solve();
printAll();
