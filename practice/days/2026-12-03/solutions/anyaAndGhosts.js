const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const m = parseInt(toks[ptr++], 10);
  const t = parseInt(toks[ptr++], 10);
  const r = parseInt(toks[ptr++], 10);
  const w = new Int32Array(m);
  for (let i = 0; i < m; i++) w[i] = parseInt(toks[ptr++], 10);
  if (t < r) {
    console.log(-1);
    return;
  }
  const lit = new Uint8Array(1000);
  const active = [];
  let ans = 0;
  for (let i = 0; i < m; i++) {
    const wi = w[i];
    let alive = 0;
    for (let j = 0; j < active.length; j++) {
      if (active[j] >= wi) alive++;
    }
    let need = r - alive;
    for (let s = wi - 1; s >= wi - t && need > 0; s--) {
      if (!lit[s + 400]) {
        lit[s + 400] = 1;
        active.push(s + t);
        ans++;
        need--;
      }
    }
    if (need > 0) {
      console.log(-1);
      return;
    }
  }
  console.log(ans);
}

solve();
