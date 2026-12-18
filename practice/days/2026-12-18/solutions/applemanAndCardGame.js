const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  let k = +input[idx + 1];
  const s = input[idx + 2];
  const cnt = new Array(26).fill(0);
  for (const c of s) cnt[c.charCodeAt(0) - 65]++;
  cnt.sort((x, y) => y - x);
  let ans = 0;
  for (const c of cnt) { if (!k) break; const take = Math.min(c, k); ans += take * take; k -= take; }
  out.push(ans);
}

solve();
console.log(out.join("\n"));
