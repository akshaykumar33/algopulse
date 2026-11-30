const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    if (n < 4) {
      out.push('-1');
      continue;
    }

    const perm = [];
    for (let i = n % 2 === 1 ? n : n - 1; i >= 1; i -= 2) {
      perm.push(i);
    }
    perm.push(4);
    perm.push(2);
    for (let i = 6; i <= n; i += 2) {
      perm.push(i);
    }

    out.push(perm.join(' '));
  }

  console.log(out.join('\n'));
}

solve();
