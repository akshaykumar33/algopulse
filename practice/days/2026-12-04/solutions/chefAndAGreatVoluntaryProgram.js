const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const s = toks[ptr++];
    const x = parseInt(toks[ptr++], 10);
    const y = parseInt(toks[ptr++], 10);
    let ca = 0;
    let cb = 0;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === 'a') ca++;
      else cb++;
    }
    const res = [];
    let prev = '';
    let run = 0;
    while (ca > 0 || cb > 0) {
      let pickA;
      if (cb === 0) pickA = true;
      else if (ca === 0) pickA = false;
      else if (ca > cb) pickA = !(prev === 'a' && run === x);
      else if (cb > ca) pickA = (prev === 'b' && run === y);
      else pickA = prev !== 'a';
      if (pickA) {
        if (prev === 'a' && run === x) {
          res.push('*');
          run = 0;
        }
        res.push('a');
        if (prev === 'a') run++;
        else {
          prev = 'a';
          run = 1;
        }
        ca--;
      } else {
        if (prev === 'b' && run === y) {
          res.push('*');
          run = 0;
        }
        res.push('b');
        if (prev === 'b') run++;
        else {
          prev = 'b';
          run = 1;
        }
        cb--;
      }
    }
    out.push(res.join(''));
  }
  console.log(out.join('\n'));
}

solve();
