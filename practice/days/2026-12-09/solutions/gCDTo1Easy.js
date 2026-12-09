const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let pos = 0;

  function nextInt() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return null;
    let res = 0;
    while (pos < len && buf.charCodeAt(pos) > 32) {
      res = res * 10 + (buf.charCodeAt(pos) - 48);
      pos++;
    }
    return res;
  }

  const t = nextInt();
  if (t === null) return;
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const grid = new Array(n);
    for (let i = 0; i < n; i++) {
      grid[i] = new Array(m).fill(2);
    }
    if (n >= m) {
      for (let i = 0; i < n; i++) {
        grid[i][i % m] = 3;
      }
    } else {
      for (let j = 0; j < m; j++) {
        grid[j % n][j] = 3;
      }
    }
    for (let i = 0; i < n; i++) {
      out.push(grid[i].join(' '));
    }
  }
  console.log(out.join('\n'));
}

solve();
