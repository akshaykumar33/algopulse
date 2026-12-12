const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;
const MODN = 1000000007n;

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = readInt();
    if (m === 1) {
      print(n % MOD);
      continue;
    }
    arr.sort();
    const u = new Int32Array(n);
    const c = new Int32Array(n);
    let k = 0;
    for (let i = 0; i < n; ) {
      let j = i;
      while (j < n && arr[j] === arr[i]) j++;
      u[k] = arr[i];
      c[k] = j - i;
      k++;
      i = j;
    }
    const pref = new Int32Array(k);
    const suff = new Int32Array(k);
    let ans = 0;
    let start = 0;
    while (start < k) {
      let end = start;
      while (end + 1 < k && u[end + 1] === u[end] + 1) end++;
      const len = end - start + 1;
      if (len >= m) {
        for (let b = 0; b < len; b += m) {
          const bEnd = Math.min(len - 1, b + m - 1);
          let p = 1;
          for (let j = b; j <= bEnd; j++) {
            p = (p * c[start + j]) % MOD;
            pref[j] = p;
          }
          let s = 1;
          for (let j = bEnd; j >= b; j--) {
            s = (s * c[start + j]) % MOD;
            suff[j] = s;
          }
        }
        for (let i = 0; i <= len - m; i++) {
          if (i % m === 0) {
            ans = (ans + suff[i]) % MOD;
          } else {
            const prod = Number((BigInt(suff[i]) * BigInt(pref[i + m - 1])) % MODN);
            ans = (ans + prod) % MOD;
          }
        }
      }
      start = end + 1;
    }
    print(ans);
  }
}

solve();
printAll();
