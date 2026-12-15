const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const MOD = 998244353;

function mul(a, b) {
  const ah = a >>> 15;
  const al = a & 32767;
  return (((ah * b) % MOD) * 32768 + al * b) % MOD;
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(input[ptr++], 10);
    }
    a.sort();
    let ans = 1;
    for (let i = 0; i < n; i++) {
      const choices = a[i] - i;
      if (choices <= 0) {
        ans = 0;
        break;
      }
      ans = mul(ans, choices % MOD);
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
