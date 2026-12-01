var maxRevenue = function(positions, revenue, gap, boost) {
  const n = positions.length;
  const prevGap = new Int32Array(n).fill(-1);
  const nextGap = new Int32Array(n).fill(n);
  const prev2Gap = new Int32Array(n).fill(-1);
  const next2Gap = new Int32Array(n).fill(n);

  let p = 0;
  for (let i = 0; i < n; i++) {
    while (p < i && positions[i] - positions[p] >= gap) p++;
    prevGap[i] = p - 1;
  }

  p = n - 1;
  for (let i = n - 1; i >= 0; i--) {
    while (p > i && positions[p] - positions[i] >= gap) p--;
    nextGap[i] = p + 1;
  }

  p = 0;
  for (let i = 0; i < n; i++) {
    while (p < i && positions[i] - positions[p] >= 2 * gap) p++;
    prev2Gap[i] = p - 1;
  }

  p = n - 1;
  for (let i = n - 1; i >= 0; i--) {
    while (p > i && positions[p] - positions[i] >= 2 * gap) p--;
    next2Gap[i] = p + 1;
  }

  const pref = new Float64Array(n);
  pref[0] = revenue[0];
  for (let i = 1; i < n; i++) {
    const pg = prevGap[i];
    const take = revenue[i] + (pg >= 0 ? pref[pg] : 0);
    pref[i] = Math.max(pref[i - 1], take);
  }

  const suff = new Float64Array(n);
  suff[n - 1] = revenue[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    const ng = nextGap[i];
    const take = revenue[i] + (ng < n ? suff[ng] : 0);
    suff[i] = Math.max(suff[i + 1], take);
  }

  let ans = pref[n - 1];
  for (let i = 0; i < n; i++) {
    const leftRev = prev2Gap[i] >= 0 ? pref[prev2Gap[i]] : 0;
    const rightRev = next2Gap[i] < n ? suff[next2Gap[i]] : 0;
    const cur = boost * revenue[i] + leftRev + rightRev;
    if (cur > ans) ans = cur;
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 4) {
      console.log(JSON.stringify(maxRevenue(JSON.parse(lines[i]), JSON.parse(lines[i + 1]), JSON.parse(lines[i + 2]), JSON.parse(lines[i + 3]))));
    }
  }
}

module.exports = maxRevenue;
