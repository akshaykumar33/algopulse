const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MOD = 998244353;
  const n = readInt();
  const divs = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    for (let j = i; j <= n; j += i) {
      divs[j]++;
    }
  }
  let pref = 0;
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    ans = (pref + divs[i]) % MOD;
    pref = (pref + ans) % MOD;
  }
  print(ans);
}

solve();
printAll();
