'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt(), m = nextInt();
  const w = new Uint8Array(n + 1);
  for (let i = 1; i <= n; i++) w[i] = nextInt();
  const adj = Array.from({ length: n + 1 }, () => []);
  const deg = new Int32Array(n + 1);
  for (let i = 0; i < m; i++) {
    const u = nextInt(), v = nextInt();
    adj[u].push(v);
    adj[v].push(u);
    deg[u]++;
    deg[v]++;
  }
  const vis = new Uint8Array(n + 1);
  const compOpen = new Int32Array(n + 1);
  const compId = new Int32Array(n + 1);
  let cid = 0;
  let pairs = 0;
  for (let i = 1; i <= n; i++) {
    if (vis[i]) continue;
    cid++;
    const q = [i];
    vis[i] = 1;
    compId[i] = cid;
    let open = w[i];
    let head = 0;
    while (head < q.length) {
      const u = q[head++];
      for (const v of adj[u]) {
        if (!vis[v]) {
          vis[v] = 1;
          compId[v] = cid;
          open += w[v];
          q.push(v);
        }
      }
    }
    compOpen[cid] = open;
    pairs += (open * (open - 1)) / 2;
  }
  const removed = new Uint8Array(n + 1);
  const q = [];
  for (let i = 1; i <= n; i++) {
    if (compOpen[compId[i]] < 2) {
      removed[i] = 1;
    } else if (w[i] === 0 && deg[i] <= 1) {
      q.push(i);
      removed[i] = 1;
    }
  }
  let head = 0;
  while (head < q.length) {
    const u = q[head++];
    for (const v of adj[u]) {
      if (!removed[v]) {
        deg[v]--;
        if (w[v] === 0 && deg[v] <= 1) {
          removed[v] = 1;
          q.push(v);
        }
      }
    }
  }
  let rooms = 0;
  for (let i = 1; i <= n; i++) if (!removed[i]) rooms++;
  console.log(pairs + ' ' + rooms);
}
solve();

