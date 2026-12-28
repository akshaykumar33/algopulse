const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function sumDown(hi, cnt) {
  return (cnt * (2n * hi - cnt + 1n)) >> 1n;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = BigInt(data[ptr++]);
    const k = readInt();
    const x = BigInt(data[ptr++]);
    const p = new Array(k);
    let mn = 0n;
    let ans = 0n;
    for (let i = 0; i < k; i++) {
      const v = BigInt(data[ptr++]);
      p[i] = v;
      ans += v;
      if (i === 0 || v < mn) mn = v;
    }
    p.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));

    let rem = n - BigInt(k);
    let cur = mn + x;
    for (let i = 0; i < k && rem > 0n; i++) {
      const v = p[i];
      if (cur > v) {
        const gap = cur - v;
        const take = rem < gap ? rem : gap;
        ans += sumDown(cur, take);
        rem -= take;
      }
      cur = v - 1n;
    }
    if (rem > 0n) {
      ans += sumDown(cur, rem);
    }
    print(ans.toString());
  }
}

solve();
printAll();
