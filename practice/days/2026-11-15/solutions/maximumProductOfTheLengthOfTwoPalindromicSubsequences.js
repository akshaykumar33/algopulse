var maxProduct = function(s) {
  const n = s.length;
  const total = 1 << n;
  const full = total - 1;
  const pal = new Int32Array(total);
  const best = new Int32Array(total);
  for (let mask = 1; mask < total; mask++) {
    let l = 0;
    let r = n - 1;
    let len = 0;
    let ok = true;
    while (l <= r) {
      while (l < r && !((mask >> l) & 1)) l++;
      while (l < r && !((mask >> r) & 1)) r--;
      if (!((mask >> l) & 1)) break;
      if (s[l] !== s[r]) {
        ok = false;
        break;
      }
      len += l === r ? 1 : 2;
      l++;
      r--;
    }
    if (ok) {
      pal[mask] = len;
      best[mask] = len;
    }
  }
  for (let i = 0; i < n; i++) {
    const bit = 1 << i;
    for (let mask = 0; mask < total; mask++) {
      if (mask & bit) {
        const sub = best[mask ^ bit];
        if (sub > best[mask]) best[mask] = sub;
      }
    }
  }
  let ans = 0;
  for (let mask = 1; mask < full; mask++) {
    if (pal[mask] > 0) {
      const prod = pal[mask] * best[full ^ mask];
      if (prod > ans) ans = prod;
    }
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(maxProduct(JSON.parse(lines[i]))));
    }
  }
}

module.exports = maxProduct;
