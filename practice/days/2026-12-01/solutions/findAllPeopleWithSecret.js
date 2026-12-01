var findAllPeople = function(n, meetings, firstPerson) {
  meetings.sort((a, b) => a[2] - b[2]);
  const par = new Int32Array(n);
  for (let i = 0; i < n; i++) par[i] = i;
  const find = (x) => {
    while (par[x] !== x) {
      par[x] = par[par[x]];
      x = par[x];
    }
    return x;
  };
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) par[rb] = ra;
  };
  union(0, firstPerson);
  const m = meetings.length;
  let i = 0;
  while (i < m) {
    const t = meetings[i][2];
    const pts = [];
    while (i < m && meetings[i][2] === t) {
      const x = meetings[i][0];
      const y = meetings[i][1];
      union(x, y);
      pts.push(x, y);
      i++;
    }
    const r0 = find(0);
    const reset = [];
    for (let j = 0; j < pts.length; j++) {
      if (find(pts[j]) !== r0) reset.push(pts[j]);
    }
    for (let j = 0; j < reset.length; j++) par[reset[j]] = reset[j];
  }
  const r0 = find(0);
  const ans = [];
  for (let u = 0; u < n; u++) {
    if (find(u) === r0) ans.push(u);
  }
  return ans;
};
var solve = findAllPeople;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = findAllPeople;
