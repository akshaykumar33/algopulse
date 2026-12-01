const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const x = parseInt(tokens[ptr++], 10);
    const y = parseInt(tokens[ptr++], 10);
    const s = parseInt(tokens[ptr++], 10);
    let rows = 0;
    let prev = 0;
    for (let i = 0; i < x; i++) {
      const r = parseInt(tokens[ptr++], 10);
      rows += Math.floor((r - prev - 1) / s);
      prev = r;
    }
    rows += Math.floor((n + 1 - prev - 1) / s);
    let cols = 0;
    prev = 0;
    for (let i = 0; i < y; i++) {
      const c = parseInt(tokens[ptr++], 10);
      cols += Math.floor((c - prev - 1) / s);
      prev = c;
    }
    cols += Math.floor((m + 1 - prev - 1) / s);
    out.push(rows * cols);
  }
  console.log(out.join('\n'));
}

solve();
