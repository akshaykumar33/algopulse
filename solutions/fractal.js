const fs = require('fs');

function solve() {
  const useFile = fs.existsSync('input.txt');
  const raw = fs.readFileSync(useFile ? 'input.txt' : 0, 'utf-8').trim().split(/\s+/);
  if (raw.length < 3) return;
  const n = parseInt(raw[0], 10);
  const k = parseInt(raw[1], 10);
  const grid = raw.slice(2, 2 + n);
  let size = 1;
  for (let i = 0; i < k; i++) size *= n;
  const out = [];
  for (let r = 0; r < size; r++) {
    let row = '';
    for (let c = 0; c < size; c++) {
      let black = false;
      let rr = r, cc = c;
      for (let s = 0; s < k; s++) {
        if (grid[rr % n][cc % n] === '*') {
          black = true;
          break;
        }
        rr = Math.floor(rr / n);
        cc = Math.floor(cc / n);
      }
      row += black ? '*' : '.';
    }
    out.push(row);
  }
  const ans = out.join('\n');
  if (useFile) fs.writeFileSync('output.txt', ans + '\n');
  else console.log(ans);
}

solve();
