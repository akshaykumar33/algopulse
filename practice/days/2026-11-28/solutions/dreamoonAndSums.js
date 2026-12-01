const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readBigIntArray = () => readLine().trim().split(/\s+/).map(BigInt);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MOD = 1000000007n;
  const [a, b] = readBigIntArray();
  const sm = (b * (b - 1n) / 2n) % MOD;
  const sk = (b * (a * (a + 1n) / 2n) + a) % MOD;
  print(((sm * sk) % MOD).toString());
}

solve();
printAll();
