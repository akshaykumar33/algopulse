const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solveCase(n, adj) {
  if ((n & 1) === 1) return false;
  const match = new Int32Array(n).fill(-1);
  const p = new Int32Array(n);
  const base = new Int32Array(n);
  const used = new Uint8Array(n);
  const blossom = new Uint8Array(n);
  const inQ = new Uint8Array(n);
  const mark = new Int32Array(n);
  let timer = 0;

  function lca(a, b) {
    timer++;
    while (true) {
      a = base[a];
      mark[a] = timer;
      if (match[a] === -1) break;
      a = p[match[a]];
    }
    while (true) {
      b = base[b];
      if (mark[b] === timer) return b;
      b = p[match[b]];
    }
  }

  function markPath(v, b, children, q) {
    while (base[v] !== b) {
      blossom[base[v]] = blossom[base[match[v]]] = 1;
      p[v] = children;
      children = match[v];
      v = p[match[v]];
    }
  }

  function findPath(root) {
    used.fill(0);
    p.fill(-1);
    for (let i = 0; i < n; i++) base[i] = i;
    used[root] = 1;
    const q = [root];
    let head = 0;
    while (head < q.length) {
      const v = q[head++];
      const nb = adj[v];
      for (let i = 0; i < nb.length; i++) {
        const to = nb[i];
        if (base[v] === base[to] || match[v] === to) continue;
        if (to === root || (match[to] !== -1 && p[match[to]] !== -1)) {
          const curbase = lca(v, to);
          blossom.fill(0);
          markPath(v, curbase, to, q);
          markPath(to, curbase, v, q);
          for (let j = 0; j < n; j++) {
            if (blossom[base[j]]) {
              base[j] = curbase;
              if (!used[j]) {
                used[j] = 1;
                q.push(j);
              }
            }
          }
        } else if (p[to] === -1) {
          p[to] = v;
          if (match[to] === -1) return to;
          const nxt = match[to];
          used[nxt] = 1;
          q.push(nxt);
        }
      }
    }
    return -1;
  }

  for (let i = 0; i < n; i++) {
    if (match[i] === -1) {
      const v = findPath(i);
      if (v === -1) return false;
      let cur = v;
      while (cur !== -1) {
        const pv = p[cur];
        const ppv = match[pv];
        match[cur] = pv;
        match[pv] = cur;
        cur = ppv;
      }
    }
  }
  return true;
}

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < m; i++) {
      const u = parseInt(toks[ptr++], 10) - 1;
      const v = parseInt(toks[ptr++], 10) - 1;
      adj[u].push(v);
      adj[v].push(u);
    }
    out.push(solveCase(n, adj) ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
