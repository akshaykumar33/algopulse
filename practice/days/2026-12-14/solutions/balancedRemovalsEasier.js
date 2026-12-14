const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const x = new Int32Array(n);
  const y = new Int32Array(n);
  const z = new Int32Array(n);
  const idx = new Array(n);
  for (let i = 0; i < n; i++) {
    x[i] = parseInt(tokens[ptr++], 10);
    y[i] = parseInt(tokens[ptr++], 10);
    z[i] = parseInt(tokens[ptr++], 10);
    idx[i] = i;
  }
  idx.sort((a, b) => (x[a] - x[b]) || (y[a] - y[b]) || (z[a] - z[b]));
  const out = [];
  const rem1 = [];
  for (let i = 0; i < n; i++) {
    if (i + 1 < n && x[idx[i]] === x[idx[i + 1]] && y[idx[i]] === y[idx[i + 1]]) {
      out.push(`${idx[i] + 1} ${idx[i + 1] + 1}`);
      i++;
    } else {
      rem1.push(idx[i]);
    }
  }
  const rem2 = [];
  for (let i = 0; i < rem1.length; i++) {
    if (i + 1 < rem1.length && x[rem1[i]] === x[rem1[i + 1]]) {
      out.push(`${rem1[i] + 1} ${rem1[i + 1] + 1}`);
      i++;
    } else {
      rem2.push(rem1[i]);
    }
  }
  for (let i = 0; i < rem2.length; i += 2) {
    out.push(`${rem2[i] + 1} ${rem2[i + 1] + 1}`);
  }
  console.log(out.join('\n'));
}

solve();
