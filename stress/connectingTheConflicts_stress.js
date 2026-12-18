const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/connectingTheConflicts.js');
function mis(N, adj) {
  let best = 0;
  for (let m = 0; m < 1 << N; m++) {
    let ok = true;
    for (let u = 0; u < N && ok; u++) if (m >> u & 1) for (const v of adj[u]) if (m >> v & 1) { ok = false; break; }
    if (ok) best = Math.max(best, m.toString(2).split('1').length - 1);
  }
  return best;
}
const T = 300; let inp = T + '\n'; const tests = [];
for (let t = 0; t < T; t++) {
  const k = 2 + Math.floor(Math.random() * 3); const trees = [];
  inp += k + '\n';
  for (let i = 0; i < k; i++) {
    const n = 1 + Math.floor(Math.random() * 4); const e = [];
    for (let v = 2; v <= n; v++) e.push([1 + Math.floor(Math.random() * (v - 1)), v]);
    trees.push([n, e]); inp += n + '\n' + e.map(x => x.join(' ')).join('\n') + (e.length ? '\n' : '');
  }
  tests.push(trees);
}
const lines = execSync(`node "${sol}"`, { input: inp }).toString().trim().split('\n');
let p = 0, ok = true;
for (const trees of tests) {
  const off = []; let N = 0; for (const [n] of trees) { off.push(N); N += n; }
  const base = Array.from({ length: N }, () => []);
  trees.forEach(([n, e], i) => e.forEach(([u, v]) => { base[off[i] + u - 1].push(off[i] + v - 1); base[off[i] + v - 1].push(off[i] + u - 1); }));
  const add = []; for (let i = 0; i < trees.length - 1; i++) add.push(lines[p++].split(' ').map(Number));
  const adj = base.map(x => x.slice());
  for (const [t1, v1, t2, v2] of add) { const a = off[t1 - 1] + v1 - 1, b = off[t2 - 1] + v2 - 1; adj[a].push(b); adj[b].push(a); }
  const seen = new Set([0]), st = [0]; while (st.length) { const u = st.pop(); for (const v of adj[u]) if (!seen.has(v)) { seen.add(v); st.push(v); } }
  let best = 0;
  if (N <= 12) {
    const sum = trees.reduce((s, [n, e]) => { const a = Array.from({ length: n }, () => []); e.forEach(([u, v]) => { a[u - 1].push(v - 1); a[v - 1].push(u - 1); }); return s + mis(n, a); }, 0);
    const allSingle = trees.every(([n]) => n === 1);
    best = allSingle ? sum - 1 : sum;
    if (seen.size !== N || mis(N, adj) !== best) { ok = false; console.log('bad', JSON.stringify(trees), JSON.stringify(add)); break; }
  }
}
console.log(ok ? 'ok' : 'FAIL');
