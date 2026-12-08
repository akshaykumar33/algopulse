const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const v1 = parseInt(toks[0], 10);
  const v2 = parseInt(toks[1], 10);
  const v3 = parseInt(toks[2], 10);
  const vm = parseInt(toks[3], 10);
  const c3 = Math.max(v3, vm);
  if (c3 > 2 * v3 || c3 > 2 * vm) {
    console.log(-1);
    return;
  }
  const c2 = Math.max(v2, c3 + 1, 2 * vm + 1);
  if (c2 > 2 * v2) {
    console.log(-1);
    return;
  }
  const c1 = Math.max(v1, c2 + 1);
  if (c1 > 2 * v1) {
    console.log(-1);
    return;
  }
  console.log(c1 + '\n' + c2 + '\n' + c3);
}

solve();
