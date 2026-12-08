const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[0], 10);
  const arr = toks[1].split('');
  const cols = ['R', 'G', 'B'];
  let ans = 0;
  for (let i = 1; i < n; i++) {
    if (arr[i] === arr[i - 1]) {
      ans++;
      for (let c = 0; c < 3; c++) {
        if (cols[c] !== arr[i - 1] && (i + 1 === n || cols[c] !== arr[i + 1])) {
          arr[i] = cols[c];
          break;
        }
      }
    }
  }
  console.log(ans + '\n' + arr.join(''));
}

solve();
