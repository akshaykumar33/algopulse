const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const n = s.length;
  for (let len = Math.floor(n / 2) + 1; len < n; len++) {
    if (s.slice(0, len) === s.slice(n - len)) {
      console.log('YES\n' + s.slice(0, len));
      return;
    }
  }
  console.log('NO');
}

solve();
