const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (toks.length < 3) return;
  const n = parseInt(toks[0], 10);
  const d = parseInt(toks[1], 10);
  const h = parseInt(toks[2], 10);
  if (d > 2 * h || (d === 1 && n > 2)) {
    console.log(-1);
    return;
  }
  const out = [];
  let nxt = 2;
  let prev = 1;
  for (let i = 0; i < h; i++) {
    out.push(prev + ' ' + nxt);
    prev = nxt++;
  }
  prev = 1;
  for (let i = 0; i < d - h; i++) {
    out.push(prev + ' ' + nxt);
    prev = nxt++;
  }
  const hub = d > h ? 1 : 2;
  while (nxt <= n) {
    out.push(hub + ' ' + nxt);
    nxt++;
  }
  console.log(out.join('\n'));
}

solve();
