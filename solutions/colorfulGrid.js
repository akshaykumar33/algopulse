const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const d = n + m - 2;
    if (k < d || ((k - d) & 1) !== 0) {
      out.push('NO');
      continue;
    }

    const h = Array.from({ length: n }, () => new Array(m - 1).fill('R'));
    const v = Array.from({ length: n - 1 }, () => new Array(m).fill('R'));

    let lastColor;
    if (((k - d) & 3) === 0) {
      for (let j = 0; j < m - 1; j++) {
        h[0][j] = (j & 1) === 0 ? 'R' : 'B';
      }
      const startV = (m - 1) & 1;
      for (let i = 0; i < n - 1; i++) {
        v[i][m - 1] = ((startV + i) & 1) === 0 ? 'R' : 'B';
      }
      lastColor = v[n - 2][m - 1];
    } else {
      v[0][0] = 'R';
      h[1][0] = 'B';
      v[0][1] = 'R';
      h[0][1] = 'B';
      for (let j = 2; j < m - 1; j++) {
        h[0][j] = (j & 1) === 0 ? 'R' : 'B';
      }
      const startV = (m - 1) & 1;
      for (let i = 0; i < n - 1; i++) {
        v[i][m - 1] = ((startV + i) & 1) === 0 ? 'R' : 'B';
      }
      lastColor = v[n - 2][m - 1];
    }

    const opp = lastColor === 'R' ? 'B' : 'R';
    h[n - 1][m - 2] = opp;
    v[n - 2][m - 2] = lastColor;
    h[n - 2][m - 2] = opp;

    out.push('YES');
    for (let i = 0; i < n; i++) out.push(h[i].join(' '));
    for (let i = 0; i < n - 1; i++) out.push(v[i].join(' '));
  }

  console.log(out.join('\n'));
}

solve();
