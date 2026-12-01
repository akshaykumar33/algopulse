var distanceLimitedPathsExist = function(n, edgeList, queries) {
  edgeList.sort((a, b) => a[2] - b[2]);
  const q = queries.length;
  const idx = new Int32Array(q);
  for (let i = 0; i < q; i++) idx[i] = i;
  idx.sort((a, b) => queries[a][2] - queries[b][2]);
  const par = new Int32Array(n);
  for (let i = 0; i < n; i++) par[i] = i;
  const find = (x) => {
    while (par[x] !== x) {
      par[x] = par[par[x]];
      x = par[x];
    }
    return x;
  };
  const ans = new Array(q);
  let ei = 0;
  const m = edgeList.length;
  for (let i = 0; i < q; i++) {
    const qi = idx[i];
    const [p, v, lim] = queries[qi];
    while (ei < m && edgeList[ei][2] < lim) {
      const ra = find(edgeList[ei][0]);
      const rb = find(edgeList[ei][1]);
      if (ra !== rb) par[rb] = ra;
      ei++;
    }
    ans[qi] = find(p) === find(v);
  }
  return ans;
};
var solve = distanceLimitedPathsExist;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = distanceLimitedPathsExist;
