const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const n = +input[idx++], s = input[idx++];
  let p = 0, q = 0;
  while (s[p] === s[0]) p++;
  while (s[n - 1 - q] === s[n - 1]) q++;
  const MOD = 998244353;
  out.push(s[0] === s[n - 1] ? ((p + 1) * (q + 1)) % MOD : (p + q + 1) % MOD);
}

solve();
console.log(out.join("\n"));
