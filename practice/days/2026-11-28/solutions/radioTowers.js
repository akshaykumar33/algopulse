const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;
const mul = (a, b) => ((((a * (b >>> 16)) % MOD) * 65536) + a * (b & 65535)) % MOD;

function solve() {
  const n = readInt();
  let a = 0, b = 1;
  for (let i = 1; i < n; i++) {
    const c = (a + b) % MOD;
    a = b;
    b = c;
  }
  const inv2 = (MOD + 1) / 2;
  let ans = b;
  for (let i = 0; i < n; i++) ans = mul(ans, inv2);
  print(ans);
}

solve();
printAll();
