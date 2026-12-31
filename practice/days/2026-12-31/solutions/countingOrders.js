const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007n;

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    const b = readIntArray();
    a.sort((x, y) => x - y);
    b.sort((x, y) => x - y);
    let ptr = n - 1;
    let ans = 1n;
    for (let i = n - 1; i >= 0; i--) {
      while (ptr >= 0 && a[ptr] > b[i]) {
        ptr--;
      }
      const greater = n - 1 - ptr;
      const used = n - 1 - i;
      const ways = greater - used;
      if (ways <= 0) {
        ans = 0n;
        break;
      }
      ans = (ans * BigInt(ways)) % MOD;
    }
    print(ans.toString());
  }
}

solve();
printAll();
