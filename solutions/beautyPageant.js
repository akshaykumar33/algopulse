const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 2) return;
  const n = parseInt(input[0], 10);
  const k = parseInt(input[1], 10);

  const c = [];
  for (let i = 0; i < n; i++) {
    c.push(parseInt(input[2 + i], 10));
  }
  c.sort((a, b) => b - a);

  const out = [];
  let count = 0;

  for (let i = 0; i < n && count < k; i++) {
    const prefix = [];
    for (let p = 0; p < i; p++) {
      prefix.push(c[p]);
    }
    for (let j = i; j < n && count < k; j++) {
      const cur = prefix.concat(c[j]);
      out.push(cur.length + ' ' + cur.join(' '));
      count++;
    }
  }

  console.log(out.join('\n'));
}

solve();
