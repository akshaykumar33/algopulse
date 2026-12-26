const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAXA = 500000;
const MOD = 1000000007;
const spf = new Int32Array(MAXA + 1);
for (let i = 2; i <= MAXA; i++) {
  if (spf[i] === 0) {
    spf[i] = i;
    if (i * i <= MAXA) {
      for (let j = i * i; j <= MAXA; j += i) {
        if (spf[j] === 0) spf[j] = i;
      }
    }
  }
}

const cnt = new Int32Array(MAXA + 1);

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    readInt();
    const touched = [];
    for (let i = 0; i < n; i++) {
      let x = readInt();
      while (x > 1) {
        const p = spf[x];
        if (cnt[p] === 0) touched.push(p);
        let e = 0;
        while (x % p === 0) {
          x = (x / p) | 0;
          e++;
        }
        cnt[p] += e;
      }
    }
    let ans = 1;
    for (let i = 0; i < touched.length; i++) {
      const p = touched[i];
      ans = (ans * (1 + cnt[p])) % MOD;
      cnt[p] = 0;
    }
    print(ans);
  }
}

solve();
printAll();
