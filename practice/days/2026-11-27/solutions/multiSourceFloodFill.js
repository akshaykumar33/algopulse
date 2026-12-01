var colorGrid = function(n, m, sources) {
  const dist = new Int32Array(n * m).fill(-1);
  const col = new Int32Array(n * m);
  const q = new Int32Array(n * m);
  let head = 0, tail = 0;
  for (let i = 0; i < sources.length; i++) {
    const u = sources[i][0] * m + sources[i][1];
    const c = sources[i][2];
    if (dist[u] === -1) {
      dist[u] = 0;
      col[u] = c;
      q[tail++] = u;
    } else if (c > col[u]) {
      col[u] = c;
    }
  }
  while (head < tail) {
    const u = q[head++];
    const r = (u / m) | 0;
    const c = u - r * m;
    const nd = dist[u] + 1;
    const cu = col[u];
    if (r > 0) {
      const v = u - m;
      if (dist[v] === -1) { dist[v] = nd; col[v] = cu; q[tail++] = v; }
      else if (dist[v] === nd && cu > col[v]) col[v] = cu;
    }
    if (r + 1 < n) {
      const v = u + m;
      if (dist[v] === -1) { dist[v] = nd; col[v] = cu; q[tail++] = v; }
      else if (dist[v] === nd && cu > col[v]) col[v] = cu;
    }
    if (c > 0) {
      const v = u - 1;
      if (dist[v] === -1) { dist[v] = nd; col[v] = cu; q[tail++] = v; }
      else if (dist[v] === nd && cu > col[v]) col[v] = cu;
    }
    if (c + 1 < m) {
      const v = u + 1;
      if (dist[v] === -1) { dist[v] = nd; col[v] = cu; q[tail++] = v; }
      else if (dist[v] === nd && cu > col[v]) col[v] = cu;
    }
  }
  const res = new Array(n);
  for (let i = 0; i < n; i++) {
    const row = new Array(m);
    const base = i * m;
    for (let j = 0; j < m; j++) row[j] = col[base + j];
    res[i] = row;
  }
  return res;
};
var solve = colorGrid;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    const res = solve(...parsed);
    console.log(JSON.stringify(res));
  }
}
module.exports = colorGrid;
