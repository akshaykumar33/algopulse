const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;
  let ptr = 0;

  const n = parseInt(tokens[ptr++], 10);
  const a = [];
  for (let i = 0; i < n; i++) {
    a.push(parseInt(tokens[ptr++], 10));
  }

  let minH = 0;
  let maxH = 0;
  let currentH = 0;

  for (let i = 0; i < n; i++) {
    if (i % 2 === 0) {
      currentH += a[i];
    } else {
      currentH -= a[i];
    }
    minH = Math.min(minH, currentH);
    maxH = Math.max(maxH, currentH);
  }

  const height = maxH - minH;

  let totalWidth = 0;
  for (let i = 0; i < n; i++) {
    totalWidth += a[i];
  }

  const grid = Array(height).fill(0).map(() => Array(totalWidth).fill(' '));

  let x = 0;
  let y = -minH;

  for (let i = 0; i < n; i++) {
    const len = a[i];
    if (i % 2 === 0) { // Up segment
      for (let j = 0; j < len; j++) {
        grid[y][x] = '/';
        x++;
        y++;
      }
      y--; // Adjust y back to the start of the next segment
    } else { // Down segment
      for (let j = 0; j < len; j++) {
        grid[y][x] = '\\';
        x++;
        y--;
      }
      y++; // Adjust y back to the start of the next segment
    }
  }

  const out = [];
  for (let r = height - 1; r >= 0; r--) {
    out.push(grid[r].join(''));
  }

  console.log(out.join('\n'));
}

solve();
