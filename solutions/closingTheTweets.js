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
  const n = parseInt(nextToken(), 10);
  const k = parseInt(nextToken(), 10);
  const open = new Uint8Array(n + 1);
  let cnt = 0;
  const out = [];
  for (let i = 0; i < k; i++) {
    const cmd = nextToken();
    if (cmd === 'CLICK') {
      const x = parseInt(nextToken(), 10);
      if (open[x]) {
        open[x] = 0;
        cnt--;
      } else {
        open[x] = 1;
        cnt++;
      }
    } else {
      open.fill(0);
      cnt = 0;
    }
    out.push(cnt);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
