const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const MAXA = 100000;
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

const last = new Int32Array(MAXA + 1);
const touched = new Int32Array(MAXA + 1);
const output = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n + 1);
    let tc = 0;
    for (let i = 1; i <= n; i++) {
      let x = readInt();
      a[i] = x;
      while (x > 1) {
        const p = spf[x];
        if (last[p] === 0) touched[tc++] = p;
        last[p] = i;
        while (x % p === 0) x = (x / p) | 0;
      }
    }
    let reach = 1;
    let ans = n - 1;
    for (let i = 1; i < n; i++) {
      let x = a[i];
      while (x > 1) {
        const p = spf[x];
        if (last[p] > reach) reach = last[p];
        while (x % p === 0) x = (x / p) | 0;
      }
      if (reach === i) {
        ans = i;
        break;
      }
    }
    for (let i = 0; i < tc; i++) last[touched[i]] = 0;
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
