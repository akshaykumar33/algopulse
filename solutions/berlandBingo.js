const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const cards = new Array(n);
  for (let i = 0; i < n; i++) {
    const m = parseInt(toks[ptr++], 10);
    const s = new Uint8Array(101);
    const arr = new Int32Array(m);
    for (let j = 0; j < m; j++) {
      const v = parseInt(toks[ptr++], 10);
      s[v] = 1;
      arr[j] = v;
    }
    cards[i] = { s, arr };
  }
  const out = [];
  for (let i = 0; i < n; i++) {
    let ok = true;
    for (let j = 0; j < n; j++) {
      if (i === j || cards[j].arr.length > cards[i].arr.length) continue;
      let sub = true;
      for (let k = 0; k < cards[j].arr.length; k++) {
        if (!cards[i].s[cards[j].arr[k]]) {
          sub = false;
          break;
        }
      }
      if (sub) {
        ok = false;
        break;
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
