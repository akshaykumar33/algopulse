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
  for (let t = 0; t < T; t++) {
    const [n, k] = readIntArray();
    const a = readIntArray();
    a.sort((x, y) => x - y);
    let prev = 0;
    let got = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const diff = a[i] - prev;
      const take = diff * (n - i);
      if (got + take >= k) {
        ans += k - got;
        break;
      }
      got += take;
      ans += take + 1;
      prev = a[i];
    }
    print(ans);
  }
}

solve();
printAll();
