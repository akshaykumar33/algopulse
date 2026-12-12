const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readBigInt = () => BigInt(input[inputIndex++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readBigInt();
  const k = readBigInt();
  if (n === 1n) {
    print(0);
    return;
  }
  const need = n - 1n;
  const maxSum = ((k - 1n) * k) / 2n;
  if (need > maxSum) {
    print(-1);
    return;
  }
  let lo = 1n;
  let hi = k - 1n;
  let ans = hi;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1n;
    const s = (mid * (2n * k - 1n - mid)) / 2n;
    if (s >= need) {
      ans = mid;
      hi = mid - 1n;
    } else {
      lo = mid + 1n;
    }
  }
  print(ans.toString());
}

solve();
printAll();
