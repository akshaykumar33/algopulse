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
    const n = parseInt(nextToken(), 10);
    const s = nextToken();
    let diff = 0;
    for (let i = 0, j = n - 1; i < j; i++, j--) {
      if (s.charCodeAt(i) !== s.charCodeAt(j)) diff++;
    }
    out.push((diff + 1) >> 1);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
