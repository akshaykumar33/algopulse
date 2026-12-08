const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (toks.length < 3) return;
  const n = parseInt(toks[0], 10);
  const s = toks[1];
  const t = toks[2];
  let c11 = 0, c10 = 0, c01 = 0, c00 = 0;
  const len = 2 * n;
  for (let i = 0; i < len; i++) {
    if (s[i] === '1' && t[i] === '1') c11++;
    else if (s[i] === '1') c10++;
    else if (t[i] === '1') c01++;
    else c00++;
  }
  let a = 0, b = 0;
  for (let i = 0; i < len; i++) {
    if (i % 2 === 0) {
      if (c11 > 0) { c11--; a++; }
      else if (c10 > 0) { c10--; a++; }
      else if (c01 > 0) { c01--; }
      else c00--;
    } else {
      if (c11 > 0) { c11--; b++; }
      else if (c01 > 0) { c01--; b++; }
      else if (c10 > 0) { c10--; }
      else c00--;
    }
  }
  if (a > b) console.log('First');
  else if (b > a) console.log('Second');
  else console.log('Draw');
}

solve();
