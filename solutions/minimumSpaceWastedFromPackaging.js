var minWastedSpace = function(packages, boxes) {
  const MOD = 1000000007;
  const n = packages.length;
  packages.sort((a, b) => a - b);
  let pkgSum = 0;
  for (let i = 0; i < n; i++) pkgSum += packages[i];
  const maxPkg = packages[n - 1];
  let ans = Infinity;
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    b.sort((a, b) => a - b);
    if (b[b.length - 1] < maxPkg) continue;
    let prev = 0;
    let boxSum = 0;
    for (let j = 0; j < b.length; j++) {
      const sz = b[j];
      if (sz < packages[prev]) continue;
      let lo = prev;
      let hi = n;
      while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (packages[mid] <= sz) lo = mid + 1;
        else hi = mid;
      }
      boxSum += (lo - prev) * sz;
      prev = lo;
      if (prev === n) break;
    }
    const waste = boxSum - pkgSum;
    if (waste < ans) ans = waste;
  }
  return ans === Infinity ? -1 : ans % MOD;
};
var solve = minWastedSpace;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = minWastedSpace;
