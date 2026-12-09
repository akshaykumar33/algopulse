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
    const j = nextToken();
    const s = nextToken();
    const seen = new Uint8Array(128);
    for (let i = 0; i < j.length; i++) seen[j.charCodeAt(i)] = 1;
    let ans = 0;
    for (let i = 0; i < s.length; i++) {
      if (seen[s.charCodeAt(i)]) ans++;
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
