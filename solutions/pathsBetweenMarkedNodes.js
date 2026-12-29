const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const n = readInt();
  const m = readInt();
  const open = new Uint8Array(n + 1);
  for (let i = 1; i <= n; i++) open[i] = readInt();

  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * m);
  const nxt = new Int32Array(2 * m);
  let ec = 0;
  for (let i = 0; i < m; i++) {
    const u = readInt();
    const v = readInt();
    to[ec] = v;
    nxt[ec] = head[u];
    head[u] = ec++;
    to[ec] = u;
    nxt[ec] = head[v];
    head[v] = ec++;
  }

  const vis = new Uint8Array(n + 1);
  const parent = new Int32Array(n + 1);
  const order = new Int32Array(n);
  const sub = new Int32Array(n + 1);

  let pairs = 0;
  let rooms = 0;

  for (let s = 1; s <= n; s++) {
    if (vis[s]) continue;
    let sz = 0;
    vis[s] = 1;
    parent[s] = 0;
    order[sz++] = s;

    for (let i = 0; i < sz; i++) {
      const u = order[i];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (!vis[v]) {
          vis[v] = 1;
          parent[v] = u;
          order[sz++] = v;
        }
      }
    }

    let total = 0;
    for (let i = sz - 1; i >= 0; i--) {
      const u = order[i];
      sub[u] = open[u];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (parent[v] === u) sub[u] += sub[v];
      }
    }
    total = sub[s];
    if (total < 2) continue;

    pairs += (total * (total - 1)) / 2;

    for (let i = 0; i < sz; i++) {
      const u = order[i];
      if (open[u]) {
        rooms++;
        continue;
      }
      let branches = total - sub[u] > 0 ? 1 : 0;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (parent[v] === u && sub[v] > 0) {
          branches++;
          if (branches >= 2) break;
        }
      }
      if (branches >= 2) rooms++;
    }
  }

  print(pairs + ' ' + rooms);
}

solve();
printAll();
