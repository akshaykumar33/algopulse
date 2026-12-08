const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const cnt = new Map();
  const rep = new Map();
  for (let i = 0; i < n; i++) {
    const s = toks[ptr++];
    const seen = new Set();
    for (let l = 0; l < s.length; l++) {
      for (let r = l + 1; r <= s.length; r++) {
        const sub = s.slice(l, r);
        if (!seen.has(sub)) {
          seen.add(sub);
          cnt.set(sub, (cnt.get(sub) || 0) + 1);
          if (!rep.has(sub)) rep.set(sub, s);
        }
      }
    }
  }
  const q = parseInt(toks[ptr++], 10);
  const out = [];
  for (let i = 0; i < q; i++) {
    const query = toks[ptr++];
    const c = cnt.get(query) || 0;
    if (c === 0) out.push('0 -');
    else out.push(c + ' ' + rep.get(query));
  }
  console.log(out.join('\n'));
}

solve();
