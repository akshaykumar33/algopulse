const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readBigInt = () => BigInt(input[inputIndex++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function popcountBig(x) {
  let c = 0n;
  while (x > 0n) {
    x &= x - 1n;
    c++;
  }
  return c;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readBigInt();
    const d = readBigInt();
    let best = -1n;
    let p2 = 1n;
    for (let k = 0n; p2 <= n; k++, p2 <<= 1n) {
      const rem = n - p2;
      if (rem % d !== 0n) continue;
      const q = rem / d;
      const low = q & (p2 - 1n);
      const high = q >> k;
      const steps = k + high + popcountBig(low);
      if (best === -1n || steps < best) best = steps;
    }
    print(best.toString());
  }
}

solve();
printAll();
