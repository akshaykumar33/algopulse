const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const n = parseInt(s, 10);
  if (n === 1) {
    console.log('1\n1');
    return;
  }
  const h = Math.floor(n / 2);
  const p1 = [];
  for (let i = 2; i <= h; i++) p1.push(i);
  p1.push(1);
  for (let i = h + 2; i <= n; i++) p1.push(i);
  p1.push(h + 1);
  const p2 = [n];
  for (let i = 1; i < n; i++) p2.push(i);
  console.log(p1.join(' ') + '\n' + p2.join(' '));
}

solve();
