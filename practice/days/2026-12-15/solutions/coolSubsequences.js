const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const seen = new Set();
    let dup = -1;
    for (let i = 0; i < n; i++) {
      const x = parseInt(input[ptr++], 10);
      if (dup === -1) {
        if (seen.has(x)) dup = x;
        else seen.add(x);
      }
    }
    if (dup === -1) {
      out.push('-1');
    } else {
      out.push('1');
      out.push(String(dup));
    }
  }
  console.log(out.join('\n'));
}

solve();
