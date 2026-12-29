const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => process.stdout.write(output.join('\n') + '\n');

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const m = readInt();
    const k = readInt();
    const c = new Int32Array(n);
    const order = new Array(n);
    for (let i = 0; i < n; i++) {
      c[i] = readInt();
      order[i] = i;
    }
    order.sort((a, b) => c[b] - c[a]);
    const rank = new Int32Array(n);
    for (let i = 0; i < n; i++) rank[order[i]] = i;

    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < m; i++) {
      const u = readInt();
      const v = readInt();
      const ru = rank[u];
      const rv = rank[v];
      if (ru < rv) {
        adj[ru].push(rv);
      } else {
        adj[rv].push(ru);
      }
    }
    for (let i = 0; i < n; i++) {
      if (adj[i].length > 1) adj[i].sort((a, b) => a - b);
    }

    const mark = new Int32Array(n);
    let stamp = 0;
    let found = 0;
    const cur = [];
    const res = [];

    function emit() {
      const arr = new Array(cur.length);
      for (let i = 0; i < cur.length; i++) arr[i] = order[cur[i]];
      arr.sort((a, b) => a - b);
      res.push(arr.join(' '));
      found++;
    }

    function dfs(cand) {
      for (let i = 0; i < cand.length && found < k; i++) {
        const v = cand[i];
        cur.push(v);
        const av = adj[v];
        if (av.length > 0 && i + 1 < cand.length) {
          stamp++;
          for (let j = i + 1; j < cand.length; j++) mark[cand[j]] = stamp;
          const next = [];
          for (let j = 0; j < av.length; j++) {
            const w = av[j];
            if (mark[w] === stamp) next.push(w);
          }
          if (next.length > 0) dfs(next);
        }
        if (found < k) emit();
        cur.pop();
      }
    }

    for (let r = 0; r < n && found < k; r++) {
      cur.push(r);
      if (adj[r].length > 0) dfs(adj[r]);
      if (found < k) emit();
      cur.pop();
    }

    for (let i = 0; i < res.length; i++) print(res[i]);
    print('');
  }
}

solve();
printAll();
