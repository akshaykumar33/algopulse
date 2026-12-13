const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const k = parseInt(tokens[ptr++], 10);
  const b = parseInt(tokens[ptr++], 10);
  const n = parseInt(tokens[ptr++], 10);
  const t = parseInt(tokens[ptr++], 10);

  let cur = 1;
  let j = 0;
  if (k === 1) {
    if (t > 1) {
      j = Math.floor((t - 1) / b);
      if (j > n) j = n;
    }
  } else {
    while (j < n && cur * k + b <= t) {
      cur = cur * k + b;
      j++;
    }
  }
  console.log(n - j);
}

solve();
