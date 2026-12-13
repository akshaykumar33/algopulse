const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  const s = BigInt(tokens[0]);
  const x = BigInt(tokens[1]);
  if (s < x || ((s - x) & 1n) !== 0n) {
    console.log(0);
    return;
  }
  const c = (s - x) >> 1n;
  if ((c & x) !== 0n) {
    console.log(0);
    return;
  }
  let bits = 0n;
  let tmp = x;
  while (tmp > 0n) {
    if (tmp & 1n) bits++;
    tmp >>= 1n;
  }
  let ans = 1n << bits;
  if (s === x) ans -= 2n;
  console.log(ans.toString());
}

solve();
