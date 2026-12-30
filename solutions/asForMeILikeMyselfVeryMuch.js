const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353n;

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, m] = readIntArray();
    const b = readIntArray();
    let ans = 1n;
    for (let i = 0; i < n; i++) {
      const lim = m - b[i];
      const ways = lim < i ? lim + 1 : i + 1;
      ans = (ans * BigInt(ways)) % MOD;
    }
    print(ans.toString());
  }
}

solve();
printAll();
