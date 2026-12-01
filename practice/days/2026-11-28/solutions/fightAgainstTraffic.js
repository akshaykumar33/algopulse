const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;
const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const [n, m, s, t] = readIntArray();
  const adj = Array.from({ length: n + 1 }, () => []);
  const e = new Uint8Array((n + 1) * (n + 1));
  for (let i = 0; i < m; i++) {
    const [u, v] = readIntArray();
    adj[u].push(v);
    adj[v].push(u);
    e[u * (n + 1) + v] = 1;
    e[v * (n + 1) + u] = 1;
  }
  const bfs = (src) => {
    const d = new Int32Array(n + 1).fill(-1);
    const q = [src];
    d[src] = 0;
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const v of adj[u]) if (d[v] < 0) { d[v] = d[u] + 1; q.push(v); }
    }
    return d;
  };
  const ds = bfs(s), dt = bfs(t);
  const D = ds[t];
  let ans = 0;
  for (let u = 1; u <= n; u++) {
    for (let v = u + 1; v <= n; v++) {
      if (e[u * (n + 1) + v]) continue;
      if (ds[u] + dt[v] + 1 >= D && ds[v] + dt[u] + 1 >= D) ans++;
    }
  }
  print(ans);
}

solve();
printAll();
