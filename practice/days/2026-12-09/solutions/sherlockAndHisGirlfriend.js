const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim();
  if (!s) return;
  const n = parseInt(s, 10);
  if (n <= 2) {
    const out = [];
    for (let i = 0; i < n; i++) out.push(1);
    console.log('1\n' + out.join(' '));
    return;
  }
  const lim = n + 1;
  const comp = new Uint8Array(lim + 1);
  for (let i = 2; i * i <= lim; i++) {
    if (!comp[i]) {
      for (let j = i * i; j <= lim; j += i) comp[j] = 1;
    }
  }
  const res = new Array(n);
  for (let i = 2; i <= lim; i++) {
    res[i - 2] = comp[i] ? 2 : 1;
  }
  console.log('2\n' + res.join(' '));
}

solve();
