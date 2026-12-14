const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const x = [0, 0, 0];
  const y = [0, 0, 0];
  for (let i = 0; i < 3; i++) {
    x[i] = parseInt(tokens[ptr++], 10);
    y[i] = parseInt(tokens[ptr++], 10);
  }
  const area = x[0] * y[0] + x[1] * y[1] + x[2] * y[2];
  const s = Math.round(Math.sqrt(area));
  if (s * s !== area) {
    console.log(-1);
    return;
  }
  const ch = ['A', 'B', 'C'];
  const perms = [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0]
  ];
  for (const p of perms) {
    for (let mask = 0; mask < 8; mask++) {
      const w0 = (mask & 1) ? y[p[0]] : x[p[0]];
      const h0 = (mask & 1) ? x[p[0]] : y[p[0]];
      const w1 = (mask & 2) ? y[p[1]] : x[p[1]];
      const h1 = (mask & 2) ? x[p[1]] : y[p[1]];
      const w2 = (mask & 4) ? y[p[2]] : x[p[2]];
      const h2 = (mask & 4) ? x[p[2]] : y[p[2]];

      if (w0 === s && w1 === s && w2 === s && h0 + h1 + h2 === s) {
        const out = [String(s)];
        const l0 = ch[p[0]].repeat(s);
        const l1 = ch[p[1]].repeat(s);
        const l2 = ch[p[2]].repeat(s);
        for (let r = 0; r < h0; r++) out.push(l0);
        for (let r = 0; r < h1; r++) out.push(l1);
        for (let r = 0; r < h2; r++) out.push(l2);
        console.log(out.join('\n'));
        return;
      }
      if (w0 === s && h0 < s && h1 === s - h0 && h2 === s - h0 && w1 + w2 === s) {
        const out = [String(s)];
        const l0 = ch[p[0]].repeat(s);
        const l12 = ch[p[1]].repeat(w1) + ch[p[2]].repeat(w2);
        for (let r = 0; r < h0; r++) out.push(l0);
        for (let r = 0; r < s - h0; r++) out.push(l12);
        console.log(out.join('\n'));
        return;
      }
    }
  }
  console.log(-1);
}

solve();
