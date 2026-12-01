const fs = require('fs');
const data = fs.readFileSync(0);
let pos = 0;
const nextInt = () => {
  while (pos < data.length && data[pos] <= 32) pos++;
  let x = 0;
  while (pos < data.length && data[pos] > 32) x = x * 10 + (data[pos++] - 48);
  return x;
};

function solve() {
  if (!data.length) return;
  const T = nextInt();
  const S = 1002;
  const grid = new Float64Array(S * S);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    grid.fill(0);
    const n = nextInt(), q = nextInt();
    for (let i = 0; i < n; i++) {
      const h = nextInt(), w = nextInt();
      grid[h * S + w] += h * w;
    }
    for (let i = 1; i <= 1000; i++) {
      const base = i * S, prev = (i - 1) * S;
      let row = 0;
      for (let j = 1; j <= 1000; j++) {
        row += grid[base + j];
        grid[base + j] = grid[prev + j] + row;
      }
    }
    for (let i = 0; i < q; i++) {
      const hs = nextInt(), ws = nextInt(), hb = nextInt() - 1, wb = nextInt() - 1;
      if (hb <= hs || wb <= ws) out.push(0);
      else out.push(grid[hb * S + wb] - grid[hs * S + wb] - grid[hb * S + ws] + grid[hs * S + ws]);
    }
  }
  console.log(out.join('\n'));
}

solve();
