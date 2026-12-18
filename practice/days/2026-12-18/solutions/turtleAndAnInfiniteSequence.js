const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const n = BigInt(input[idx++]), m = BigInt(input[idx++]);
    const l = n > m ? n - m : 0n, r = n + m;
    let x = l ^ r, k = 0n;
    while (x) { x >>= 1n; k++; }
    out.push(((l | r) | ((1n << k) - 1n)).toString());
  }
}

solve();
console.log(out.join("\n"));
