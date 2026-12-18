const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/traversingTrees.js');
function brute(n, a, par, qs) {
  a = a.slice();
  const dep = [0, 0];
  for (let i = 2; i <= n; i++) dep[i] = dep[par[i]] + 1;
  const anc = (u, v) => { while (u && u !== v) u = par[u]; return u === v; };
  for (const v of qs) for (let u = 1; u <= n; u++) if (u !== v && anc(u, v) && (dep[u] - dep[v]) % 2 === 0) { a[v] += a[u]; a[u] = 0; }
  return a.slice(1).join(' ');
}
for (let iter = 0; iter < 300; iter++) {
  const T = 5; let inp = `${T}\n`; const exp = [];
  for (let t = 0; t < T; t++) {
    const n = 1 + Math.floor(Math.random() * 9), q = 1 + Math.floor(Math.random() * 10);
    const a = [0], par = [0, 0], edges = [], qs = [];
    for (let i = 1; i <= n; i++) a.push(Math.floor(Math.random() * 10));
    const perm = [];
    for (let i = 2; i <= n; i++) { par[i] = 1 + Math.floor(Math.random() * (i - 1)); edges.push(Math.random() < .5 ? `${i} ${par[i]}` : `${par[i]} ${i}`); }
    for (let i = 0; i < q; i++) qs.push(1 + Math.floor(Math.random() * n));
    inp += `${n} ${q}\n${a.slice(1).join(' ')}\n${edges.map(x => x + '\n').join('')}${qs.join('\n')}\n`;
    exp.push(brute(n, a, par, qs));
  }
  const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
  if (got !== exp.join('\n')) { console.log('MISMATCH\n' + inp + '\nexp\n' + exp.join('\n') + '\ngot\n' + got); process.exit(1); }
}
console.log('ok');
