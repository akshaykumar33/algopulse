const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    ptr++;
    const sx = parseInt(tokens[ptr++], 10);
    const sy = parseInt(tokens[ptr++], 10);
    const ex = parseInt(tokens[ptr++], 10);
    const ey = parseInt(tokens[ptr++], 10);
    const bx = parseInt(tokens[ptr++], 10);
    const by = parseInt(tokens[ptr++], 10);
    let ans = Math.abs(sx - ex) + Math.abs(sy - ey);
    if (
      (sx === ex && ex === bx && ((sy < by && by < ey) || (ey < by && by < sy))) ||
      (sy === ey && ey === by && ((sx < bx && bx < ex) || (ex < bx && bx < sx)))
    ) {
      ans += 2;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
