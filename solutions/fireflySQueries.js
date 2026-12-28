const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);
const readBigIntArray = () => readLine().trim().split(/\s+/).map(BigInt);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, q] = readIntArray();
    const a = readIntArray();
    const nb = BigInt(n);
    const pref = new BigInt64Array(2 * n + 1);
    for (let i = 0; i < 2 * n; i++) {
      pref[i + 1] = pref[i] + BigInt(a[i < n ? i : i - n]);
    }
    const total = pref[n];
    const prefSum = (x) => {
      const full = x / nb;
      const rem = Number(x % nb);
      const shift = Number(full);
      return full * total + (pref[shift + rem] - pref[shift]);
    };
    for (let i = 0; i < q; i++) {
      const [l, r] = readBigIntArray();
      print((prefSum(r) - prefSum(l - 1n)).toString());
    }
  }
}

solve();
printAll();
