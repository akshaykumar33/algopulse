var countPairs = function(n, edges) {
  const head = new Int32Array(n).fill(-1);
  const to = new Int32Array(edges.length * 2);
  const next = new Int32Array(edges.length * 2);
  let edgeCount = 0;

  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    to[edgeCount] = v;
    next[edgeCount] = head[u];
    head[u] = edgeCount++;

    to[edgeCount] = u;
    next[edgeCount] = head[v];
    head[v] = edgeCount++;
  }

  const visited = new Uint8Array(n);
  const queue = new Int32Array(n);
  let rem = BigInt(n);
  let ans = 0n;

  for (let i = 0; i < n; i++) {
    if (visited[i] === 1) continue;

    let qh = 0, qt = 0;
    queue[qt++] = i;
    visited[i] = 1;

    while (qh < qt) {
      const u = queue[qh++];
      for (let e = head[u]; e !== -1; e = next[e]) {
        const v = to[e];
        if (visited[v] === 0) {
          visited[v] = 1;
          queue[qt++] = v;
        }
      }
    }

    const compSize = BigInt(qt);
    rem -= compSize;
    ans += compSize * rem;
  }

  return Number(ans);
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 2) {
      console.log(JSON.stringify(countPairs(JSON.parse(lines[i]), JSON.parse(lines[i + 1]))));
    }
  }
}

module.exports = countPairs;
