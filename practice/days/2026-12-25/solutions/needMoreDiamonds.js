const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAXN = 2000;
const totalLen = ((MAXN + 1) * (MAXN + 2)) >> 1;
const prob = new Float64Array(totalLen);
const off = new Int32Array(MAXN + 1);
for (let n = 1; n <= MAXN; n++) {
  off[n] = (n * (n - 1)) >> 1;
}
prob[off[1]] = 1.0;
for (let n = 2; n <= MAXN; n++) {
  const cur = off[n];
  const prev = off[n - 1];
  for (let i = 0; i < n; i++) {
    const left = i === 0 ? 1.0 : 1.0 - prob[prev + i - 1];
    const right = i === n - 1 ? 1.0 : 1.0 - prob[prev + i];
    prob[cur + i] = 0.5 * (left + right);
  }
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const base = off[n];
    let ans = 0;
    for (let i = 0; i < n; i++) {
      ans += prob[base + i] * readInt();
    }
    print(ans.toFixed(3));
  }
}

solve();
printAll();
