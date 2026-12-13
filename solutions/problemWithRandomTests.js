const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const s = tokens[ptr++];
  const first1 = s.indexOf('1');
  if (first1 === -1) {
    console.log('0');
    return;
  }
  const t = s.slice(first1);
  const m = t.length;
  const z = t.indexOf('0');
  if (z === -1) {
    console.log(t);
    return;
  }

  let cands = [];
  for (let sh = 1; sh <= z; sh++) cands.push(sh);

  for (let j = z + 1; j < m && cands.length > 1; j++) {
    if (t.charCodeAt(j) === 48) {
      const next = [];
      for (let k = 0; k < cands.length; k++) {
        const sh = cands[k];
        if (t.charCodeAt(j - sh) === 49) next.push(sh);
      }
      if (next.length > 0) cands = next;
    }
  }

  const bestSh = cands[0];
  const res = new Array(m);
  for (let j = 0; j < m; j++) {
    if (t.charCodeAt(j) === 49 || (j >= bestSh && t.charCodeAt(j - bestSh) === 49)) {
      res[j] = '1';
    } else {
      res[j] = '0';
    }
  }
  console.log(res.join(''));
}

solve();
