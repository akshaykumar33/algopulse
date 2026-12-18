const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const n = +input[idx++] * 2;
  const e = [];
  for (let i = 2; i <= n; i++) for (let j = 1; j < i; j++) e.push([+input[idx++], i, j]);
  e.sort((x, y) => y[0] - x[0]);
  const mate = new Array(n + 1).fill(0);
  for (const [, i, j] of e) if (!mate[i] && !mate[j]) { mate[i] = j; mate[j] = i; }
  out.push(mate.slice(1).join(' '));
}

solve();
console.log(out.join("\n"));
