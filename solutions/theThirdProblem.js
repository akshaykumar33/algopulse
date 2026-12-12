const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const pos = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      pos[readInt()] = i;
    }
    let l = pos[0];
    let r = pos[0];
    let ans = 1;
    for (let x = 1; x < n; x++) {
      const p = pos[x];
      if (p < l) {
        l = p;
      } else if (p > r) {
        r = p;
      } else {
        ans = (ans * (r - l + 1 - x)) % MOD;
      }
    }
    print(ans);
  }
}

solve();
printAll();
