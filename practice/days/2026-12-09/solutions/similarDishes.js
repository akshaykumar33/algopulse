const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextToken() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  const start = pos;
  while (pos < buf.length && buf[pos] > 32) pos++;
  return buf.toString('utf8', start, pos);
}

function solve() {
  const t = parseInt(nextToken(), 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const a = [nextToken(), nextToken(), nextToken(), nextToken()];
    let cnt = 0;
    for (let i = 0; i < 4; i++) {
      const w = nextToken();
      if (w === a[0] || w === a[1] || w === a[2] || w === a[3]) cnt++;
    }
    out.push(cnt >= 2 ? 'similar' : 'dissimilar');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
