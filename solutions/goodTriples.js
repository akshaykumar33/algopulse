const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 1) return;
  const t = parseInt(input[0], 10);
  const out = [];

  const ways = [1, 3, 6, 10, 15, 21, 28, 36, 45, 55];

  for (let tc = 1; tc <= t; tc++) {
    const s = input[tc];
    let prod = 1n;
    for (let i = 0; i < s.length; i++) {
      const d = s.charCodeAt(i) - 48;
      prod *= BigInt(ways[d]);
    }
    out.push(prod.toString());
  }

  console.log(out.join('\n'));
}

solve();
