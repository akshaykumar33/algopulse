'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;
const MAXN = 1005;
const C = new Array(MAXN);
for (let i = 0; i < MAXN; i++) {
  const row = new Int32Array(i + 1);
  row[0] = 1;
  row[i] = 1;
  for (let j = 1; j < i; j++) {
    let v = C[i - 1][j - 1] + C[i - 1][j];
    if (v >= MOD) v -= MOD;
    row[j] = v;
  }
  C[i] = row;
}

const pow2 = new Int32Array(MAXN);
pow2[0] = 1;
for (let i = 1; i < MAXN; i++) {
  let v = pow2[i - 1] * 2;
  if (v >= MOD) v -= MOD;
  pow2[i] = v;
}

function solve() {
  if (!data[0]) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    a.sort();

    let ans = pow2[n - 1];
    for (let i = 0; i < n; i++) {
      const ai = a[i];
      for (let j = i + 1; j < n; j++) {
        if (a[j] !== ai) break;
        ans += C[i + n - 1 - j][i];
        if (ans >= MOD) ans -= MOD;
      }
    }
    print(ans);
  }
}

solve();
printAll();
