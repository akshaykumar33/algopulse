const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;
const next = () => input[idx++];
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const sp = [1n];
for (let m = 1; m <= 66; m++) {
  let num = 1n, den = 1n;
  const k = Math.floor(m / 2);
  for (let i = 1; i <= k; i++) {
    num *= BigInt(m - i + 1);
    den *= BigInt(i);
  }
  sp.push(num / den);
}

function solve() {
  if (!input.length || !input[0]) return;
  const T = parseInt(next(), 10);
  for (let t = 0; t < T; t++) {
    const n = BigInt(next());
    let ans = 2;
    while (sp[ans] < n) ans++;
    print(ans);
  }
}

solve();
printAll();
