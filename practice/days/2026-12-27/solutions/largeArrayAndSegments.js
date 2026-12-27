const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const readBigInt = () => BigInt(input[idx++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readBigInt();
    const x = readBigInt();
    const a = new Array(n);
    let s = 0n;
    for (let i = 0; i < n; i++) {
      const v = readBigInt();
      a[i] = v;
      s += v;
    }
    const total = s * k;
    if (total < x) {
      print('0');
      continue;
    }
    const q = (x - 1n) / s;
    const rem = x - q * s;
    let cur = 0n;
    let taken = 0n;
    for (let i = n - 1; i >= 0; i--) {
      cur += a[i];
      taken++;
      if (cur >= rem) break;
    }
    const sufLen = q * BigInt(n) + taken;
    const ans = BigInt(n) * k - sufLen + 1n;
    print(ans.toString());
  }
}

solve();
printAll();
