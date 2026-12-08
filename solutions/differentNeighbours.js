const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    if (n === 1 && m === 1) {
      out.push('1');
      out.push('1');
    } else if (n === 1) {
      const k = m <= 2 ? 1 : 2;
      out.push('' + k);
      const row = [];
      for (let j = 0; j < m; j++) row.push((Math.floor(j / 2) % 2) + 1);
      out.push(row.join(' '));
    } else if (m === 1) {
      const k = n <= 2 ? 1 : 2;
      out.push('' + k);
      for (let i = 0; i < n; i++) out.push('' + ((Math.floor(i / 2) % 2) + 1));
    } else if (n === 2 && m === 2) {
      out.push('2');
      out.push('1 1');
      out.push('2 2');
    } else if (n === 2) {
      out.push('3');
      const r0 = [], r1 = [];
      for (let j = 0; j < m; j++) {
        r0.push((Math.floor(j / 2) % 3) + 1);
        r1.push((Math.floor((j + 3) / 2) % 3) + 1);
      }
      out.push(r0.join(' '));
      out.push(r1.join(' '));
    } else if (m === 2) {
      out.push('3');
      for (let i = 0; i < n; i++) {
        out.push(((Math.floor(i / 2) % 3) + 1) + ' ' + ((Math.floor((i + 3) / 2) % 3) + 1));
      }
    } else {
      out.push('4');
      const pat = [
        [1, 1, 2, 2],
        [3, 4, 4, 3],
        [2, 2, 1, 1],
        [4, 3, 3, 4],
      ];
      for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < m; j++) row.push(pat[i & 3][j & 3]);
        out.push(row.join(' '));
      }
    }
  }
  console.log(out.join('\n'));
}

solve();
