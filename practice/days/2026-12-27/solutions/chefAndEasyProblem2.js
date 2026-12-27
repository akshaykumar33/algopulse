const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAXA = 1000005;
const spf = new Int32Array(MAXA);
for (let i = 2; i < MAXA; i++) {
  if (spf[i] === 0) {
    spf[i] = i;
    if (i * i < MAXA) {
      for (let j = i * i; j < MAXA; j += i) {
        if (spf[j] === 0) spf[j] = i;
      }
    }
  }
}

const maxExp = new Int32Array(MAXA);

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const touched = [];
    for (let i = 0; i < n; i++) {
      let x = readInt();
      while (x > 1) {
        const p = spf[x];
        let e = 0;
        while (x % p === 0) {
          x = (x / p) | 0;
          e++;
        }
        if (maxExp[p] === 0) touched.push(p);
        if (e > maxExp[p]) maxExp[p] = e;
      }
    }
    let ans = 0;
    for (let i = 0; i < touched.length; i++) {
      const p = touched[i];
      ans += maxExp[p];
      maxExp[p] = 0;
    }
    print(ans);
  }
}

solve();
printAll();
