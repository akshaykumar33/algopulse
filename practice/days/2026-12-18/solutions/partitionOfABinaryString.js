const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;
const MOD = 998244353;
const N = 5001;

const bell = new Int32Array(N + 1);
let row = new Int32Array(N + 2);
row[0] = 1;
bell[0] = 1;
for (let i = 1; i <= N; i++) {
  const nr = new Int32Array(N + 2);
  nr[0] = row[i - 1];
  for (let j = 1; j <= i; j++) {
    let v = nr[j - 1] + row[j - 1];
    if (v >= MOD) v -= MOD;
    nr[j] = v;
  }
  bell[i] = nr[0];
  row = nr;
}
const til = new Int32Array(N + 1);
til[0] = 1;
for (let i = 2; i <= N; i++) til[i] = ((til[i - 2] + (i >= 3 ? til[i - 3] : 0)) % MOD);

function solve() {
  const t = +input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++];
    const s = input[idx++];
    let cost = n, ways = 1, z = 0, o = 0;
    let i = 0;
    while (i < n) {
      let j = i;
      while (j + 1 < n && s[j + 1] !== s[j]) j++;
      const len = j - i + 1;
      if (len >= 2) {
        cost += len;
        ways = Number(BigInt(ways) * BigInt(til[len]) % BigInt(MOD));
      } else if (s[i] === '0') z++; else o++;
      i = j + 1;
    }
    ways = Number(BigInt(ways) * BigInt(bell[z]) % BigInt(MOD) * BigInt(bell[o]) % BigInt(MOD));
    out.push(cost + ' ' + ways);
  }
  console.log(out.join('\n'));
}

solve();
