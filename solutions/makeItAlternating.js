const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const nextStr = () => data[idx++];
const out = [];

const MOD = 998244353n;
const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const s = nextStr();
  const n = s.length;
  let ops = 0;
  let ways = 1n;
  let i = 0;
  while (i < n) {
    let j = i + 1;
    while (j < n && s[j] === s[i]) j++;
    const len = j - i;
    ops += len - 1;
    ways = (ways * BigInt(len)) % MOD;
    i = j;
  }
  for (let k = 2; k <= ops; k++) {
    ways = (ways * BigInt(k)) % MOD;
  }
  out.push(ops + ' ' + ways.toString());
}

console.log(out.join('\n'));
