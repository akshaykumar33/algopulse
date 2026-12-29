const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 500009;
const LIMIT = 2229283;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  const queries = new Int32Array(T);
  let maxN = 0;
  for (let i = 0; i < T; i++) {
    const n = readInt();
    queries[i] = n;
    if (n < LIMIT && n > maxN) maxN = n;
  }

  let ans = null;
  if (maxN > 0) {
    const div = new Uint16Array(maxN + 1);
    for (let i = 1; i <= maxN; i++) {
      for (let j = i; j <= maxN; j += i) {
        div[j]++;
      }
    }
    const cnt = new Int32Array(2048);
    ans = new Int32Array(maxN + 1);
    let cur = 1;
    for (let i = 1; i <= maxN; i++) {
      const d = div[i];
      cnt[d]++;
      cur = (cur * cnt[d]) % MOD;
      ans[i] = cur === 0 ? MOD - 1 : cur - 1;
    }
  }

  for (let i = 0; i < T; i++) {
    const n = queries[i];
    if (n >= LIMIT) {
      print(MOD - 1);
    } else {
      print(ans[n]);
    }
  }
}

solve();
printAll();
