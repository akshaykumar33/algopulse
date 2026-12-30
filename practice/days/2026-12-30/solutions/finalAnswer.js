const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = BigInt(input[inputIndex++]);
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(input[inputIndex++], 10);
    a.sort((x, y) => y - x);
    let total = 0n;
    for (let i = 0; i < n; i++) total += BigInt(a[i]);
    const a0 = BigInt(a[0]);
    const lim = k < BigInt(n) ? Number(k) : n;
    let pref = 0n;
    let best = null;
    for (let m = 1; m <= lim; m++) {
      pref += BigInt(a[m - 1]);
      const remK = k - BigInt(m);
      const maxB = m === n ? 0n : BigInt(a[m]);
      const val = pref + remK * a0 - k * maxB;
      if (best === null || val > best) best = val;
    }
    print((Number(best) / Number(total)).toFixed(12));
  }
}

solve();
printAll();
