const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;
const readLine = () => input[inputIndex++];
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const s = readLine().trim();
  const n = s.length;
  const MOD = 1000000007;
  const pw = [1];
  for (let i = 1; i <= 2 * n; i++) pw.push(pw[i - 1] * 2 % MOD);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (s[n - 1 - i] === '1') ans = (ans + pw[i + n - 1]) % MOD;
  }
  print(ans);
}

solve();
printAll();
