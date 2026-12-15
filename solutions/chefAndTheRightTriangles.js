const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const x1 = parseInt(tokens[ptr++], 10);
    const y1 = parseInt(tokens[ptr++], 10);
    const x2 = parseInt(tokens[ptr++], 10);
    const y2 = parseInt(tokens[ptr++], 10);
    const x3 = parseInt(tokens[ptr++], 10);
    const y3 = parseInt(tokens[ptr++], 10);
    const d1 = (x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2);
    const d2 = (x2 - x3) * (x2 - x3) + (y2 - y3) * (y2 - y3);
    const d3 = (x3 - x1) * (x3 - x1) + (y3 - y1) * (y3 - y1);
    if (d1 + d2 === d3 || d1 + d3 === d2 || d2 + d3 === d1) {
      ans++;
    }
  }
  console.log(ans);
}

solve();
