const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function isqrt(v) {
  if (v < 0n) return -1n;
  let x = BigInt(Math.floor(Math.sqrt(Number(v))));
  while (x * x > v) x--;
  while ((x + 1n) * (x + 1n) <= v) x++;
  return x;
}

function solve() {
  const t = +input[idx++];
  for (let tc = 0; tc < t; tc++) {
    const R = BigInt(input[idx++]), K = BigInt(input[idx++]);
    const need = (100n * R - K) * (100n * R - K);
    const R2 = R * R;
    let res = '-1';
    const st = R > 40000n ? R * 3n / 5n : 1n;
    const lim = R - 1n < st + 20000n ? R - 1n : st + 20000n;
    for (let x = st; x <= lim; x++) {
      const y = isqrt(R2 - 1n - x * x);
      if (y < 1n) continue;
      if (10000n * (x * x + y * y) >= need) { res = x + ' ' + y; break; }
    }
    out.push(res);
  }
}

solve();
console.log(out.join("\n"));
