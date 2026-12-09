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
    const a = nextToken();
    const b = nextToken();
    let i = 0;
    let j = 0;
    let ans = 0;
    let ok = true;
    while (true) {
      while (i < n && a.charCodeAt(i) !== 49) i++;
      while (j < n && b.charCodeAt(j) !== 49) j++;
      if (i === n && j === n) break;
      if (i === n || j === n) {
        ok = false;
        break;
      }
      if (i !== j) ans++;
      i++;
      j++;
    }
    out.push(ok ? ans : -1);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
