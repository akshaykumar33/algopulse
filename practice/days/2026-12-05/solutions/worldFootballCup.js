const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const teams = new Map();
  const list = [];
  for (let i = 0; i < n; i++) {
    const name = toks[ptr++];
    const obj = { name, pts: 0, gf: 0, ga: 0 };
    teams.set(name, obj);
    list.push(obj);
  }
  const m = (n * (n - 1)) / 2;
  for (let i = 0; i < m; i++) {
    const pair = toks[ptr++].split('-');
    const score = toks[ptr++].split(':');
    const t1 = teams.get(pair[0]);
    const t2 = teams.get(pair[1]);
    const g1 = parseInt(score[0], 10);
    const g2 = parseInt(score[1], 10);
    t1.gf += g1;
    t1.ga += g2;
    t2.gf += g2;
    t2.ga += g1;
    if (g1 > g2) t1.pts += 3;
    else if (g2 > g1) t2.pts += 3;
    else {
      t1.pts += 1;
      t2.pts += 1;
    }
  }
  list.sort((a, b) => {
    if (a.pts !== b.pts) return b.pts - a.pts;
    const da = a.gf - a.ga;
    const db = b.gf - b.ga;
    if (da !== db) return db - da;
    return b.gf - a.gf;
  });
  const top = list.slice(0, n / 2).map((t) => t.name);
  top.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  console.log(top.join('\n'));
}

solve();
