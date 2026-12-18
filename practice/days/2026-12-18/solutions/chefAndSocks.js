const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const j = +input[idx++], s = +input[idx++], m = +input[idx++];
  out.push(Math.floor((m - j) / s) % 2 === 1 ? 'Unlucky Chef' : 'Lucky Chef');
}

solve();
console.log(out.join('\n'));
