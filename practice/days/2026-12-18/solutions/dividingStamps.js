const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const n = +input[idx++];
  let sum = 0;
  for (let i = 0; i < n; i++) sum += +input[idx++];
  out.push(sum === n * (n + 1) / 2 ? 'YES' : 'NO');
}

solve();
console.log(out.join('\n'));
