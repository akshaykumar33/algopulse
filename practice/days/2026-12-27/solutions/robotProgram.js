const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const readBigInt = () => BigInt(input[idx++]);
const readStr = () => input[idx++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const x = readInt();
    const k = readBigInt();
    const s = readStr();
    let pos = x;
    let t1 = 0;
    for (let i = 0; i < n; i++) {
      pos += s[i] === 'L' ? -1 : 1;
      if (pos === 0) {
        t1 = i + 1;
        break;
      }
    }
    if (t1 === 0 || BigInt(t1) > k) {
      print('0');
      continue;
    }
    let ans = 1n;
    const rem = k - BigInt(t1);
    pos = 0;
    let t2 = 0;
    for (let i = 0; i < n; i++) {
      pos += s[i] === 'L' ? -1 : 1;
      if (pos === 0) {
        t2 = i + 1;
        break;
      }
    }
    if (t2 > 0) {
      ans += rem / BigInt(t2);
    }
    print(ans.toString());
  }
}

solve();
printAll();
