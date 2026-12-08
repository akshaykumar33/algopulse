const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const n = parseInt(s, 10);
  if (n < 3) {
    console.log(-1);
    return;
  }
  if (n === 3) {
    console.log(210);
    return;
  }
  let rem = 1;
  for (let i = 0; i < n - 1; i++) rem = (rem * 10) % 210;
  const add = (210 - rem) % 210;
  const tail = String(add).padStart(3, '0');
  console.log('1' + '0'.repeat(n - 4) + tail);
}

solve();
