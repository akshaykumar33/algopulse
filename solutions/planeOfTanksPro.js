const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const best = new Map();
  for (let i = 0; i < n; i++) {
    const name = toks[ptr++];
    const pts = parseInt(toks[ptr++], 10);
    const prev = best.get(name);
    if (prev === undefined || pts > prev) best.set(name, pts);
  }
  const names = Array.from(best.keys()).sort();
  const m = names.length;
  const scores = names.map((k) => best.get(k));
  const out = [String(m)];
  for (let i = 0; i < m; i++) {
    let better = 0;
    for (let j = 0; j < m; j++) {
      if (scores[j] > scores[i]) better++;
    }
    let cat = 'pro';
    if (2 * better > m) cat = 'noob';
    else if (5 * better > m) cat = 'random';
    else if (10 * better > m) cat = 'average';
    else if (100 * better > m) cat = 'hardcore';
    out.push(names[i] + ' ' + cat);
  }
  console.log(out.join('\n'));
}

solve();
