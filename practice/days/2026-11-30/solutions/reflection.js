const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 2) return;
  const l = BigInt(input[0]);
  const r = BigInt(input[1]);

  let maxWeight = 0n;

  for (let L = 1; L <= 10; L++) {
    const low = L === 1 ? 1n : 10n ** BigInt(L - 1);
    const high = 10n ** BigInt(L) - 1n;

    const curL = l > low ? l : low;
    const curR = r < high ? r : high;

    if (curL > curR) continue;

    const M = high;
    const mid1 = M / 2n;
    const mid2 = mid1 + 1n;

    const candidates = [curL, curR];
    if (mid1 >= curL && mid1 <= curR) candidates.push(mid1);
    if (mid2 >= curL && mid2 <= curR) candidates.push(mid2);

    for (let i = 0; i < candidates.length; i++) {
      const x = candidates[i];
      const w = x * (M - x);
      if (w > maxWeight) maxWeight = w;
    }
  }

  console.log(maxWeight.toString());
}

solve();
