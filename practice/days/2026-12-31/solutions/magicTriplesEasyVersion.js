const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const cnt = new Int32Array(1000001);

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const uniq = [];
    let mx = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      if (cnt[v] === 0) uniq.push(v);
      cnt[v]++;
      if (v > mx) mx = v;
    }
    let ans = 0n;
    for (let i = 0; i < uniq.length; i++) {
      const v = uniq[i];
      const c = cnt[v];
      if (c >= 3) {
        const cb = BigInt(c);
        ans += cb * (cb - 1n) * (cb - 2n);
      }
      const lim = Math.floor(Math.sqrt(mx / v));
      for (let b = 2; b <= lim; b++) {
        const c2 = cnt[v * b];
        if (c2 === 0) continue;
        const c3 = cnt[v * b * b];
        if (c3 === 0) continue;
        ans += BigInt(c) * BigInt(c2) * BigInt(c3);
      }
    }
    for (let i = 0; i < uniq.length; i++) {
      cnt[uniq[i]] = 0;
    }
    print(ans.toString());
  }
}

solve();
printAll();
