const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readBigIntArray = () => readLine().trim().split(/\s+/).map(BigInt);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  let [w, m, k] = readBigIntArray();
  let d = BigInt(m.toString().length);
  let hi = 10n ** d;
  let ans = 0n;
  while (true) {
    const cost = d * k;
    const cnt = hi - m;
    const can = w / cost;
    if (can < cnt) {
      ans += can;
      break;
    }
    ans += cnt;
    w -= cnt * cost;
    m = hi;
    hi *= 10n;
    d++;
  }
  print(ans.toString());
}

solve();
printAll();
