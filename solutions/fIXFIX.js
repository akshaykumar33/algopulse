const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!input || input.length === 0 || input[0] === '') return;
  let ptr = 0;
  const t = parseInt(input[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(input[ptr++], 10);
    const k = parseInt(input[ptr++], 10);
    if (k === n - 1) {
      out.push('-1');
      continue;
    }
    const res = new Array(n);
    for (let i = 0; i < k; i++) res[i] = i + 1;
    if (k < n) {
      for (let i = k; i < n - 1; i++) res[i] = i + 2;
      res[n - 1] = k + 1;
    }
    out.push(res.join(' '));
  }

  console.log(out.join('\n'));
}

solve();
