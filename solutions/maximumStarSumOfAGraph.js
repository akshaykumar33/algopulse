var maxStarSum = function(vals, edges, k) {
  const n = vals.length;
  const adj = Array.from({ length: n }, () => []);

  for (let i = 0; i < edges.length; i++) {
    const [u, v] = edges[i];
    if (vals[v] > 0) adj[u].push(vals[v]);
    if (vals[u] > 0) adj[v].push(vals[u]);
  }

  let ans = -Infinity;
  for (let u = 0; u < n; u++) {
    const neighbors = adj[u];
    neighbors.sort((a, b) => b - a);
    let cur = vals[u];
    const take = Math.min(k, neighbors.length);
    for (let i = 0; i < take; i++) {
      cur += neighbors[i];
    }
    if (cur > ans) ans = cur;
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 3) {
      console.log(JSON.stringify(maxStarSum(JSON.parse(lines[i]), JSON.parse(lines[i + 1]), JSON.parse(lines[i + 2]))));
    }
  }
}

module.exports = maxStarSum;
