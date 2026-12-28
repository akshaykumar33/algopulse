const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const CAP = 1000000000000000n;
  for (let t = 0; t < T; t++) {
    const parts = readLine().trim().split(/\s+/);
    const n = Number(parts[0]);
    const mb = BigInt(parts[1]);
    const m = mb > CAP ? Number(CAP) : Number(mb);
    const a = readIntArray();
    a.sort((x, y) => x - y);
    let l = 0;
    let sum = 0;
    let ans = 0;
    for (let r = 0; r < n; r++) {
      sum += a[r];
      while (l <= r && (a[r] - a[l] > 1 || sum > m)) {
        sum -= a[l];
        l++;
      }
      if (sum > ans) ans = sum;
    }
    print(ans);
  }
}

solve();
printAll();
