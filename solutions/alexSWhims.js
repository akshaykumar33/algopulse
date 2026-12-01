const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const q = parseInt(tokens[ptr++], 10);

    for (let i = 1; i < n; i++) {
      out.push(`${i} ${i + 1}`);
    }

    let cur = n - 1;
    for (let i = 0; i < q; i++) {
      const d = parseInt(tokens[ptr++], 10);
      if (cur === d) {
        out.push('-1 -1 -1');
      } else {
        out.push(`${n} ${cur} ${d}`);
        cur = d;
      }
    }
  }

  console.log(out.join('\n'));
}

solve();
