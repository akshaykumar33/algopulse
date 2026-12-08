const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  let n = BigInt(toks[0]);
  const k = BigInt(toks[1]);
  const a = BigInt(toks[2]);
  const b = BigInt(toks[3]);
  if (k === 1n) {
    console.log(((n - 1n) * a).toString());
    return;
  }
  let cost = 0n;
  while (n > 1n) {
    if (n < k) {
      cost += (n - 1n) * a;
      break;
    }
    const rem = n % k;
    if (rem !== 0n) {
      cost += rem * a;
      n -= rem;
    }
    const nxt = n / k;
    const subCost = (n - nxt) * a;
    cost += b < subCost ? b : subCost;
    n = nxt;
  }
  console.log(cost.toString());
}

solve();
