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
  if (buf.length === 0) return;
  const l = BigInt(nextToken());
  const r = BigInt(nextToken());
  const x = l ^ r;
  if (x === 0n) {
    process.stdout.write('0\n');
    return;
  }
  const len = BigInt(x.toString(2).length);
  const ans = (1n << len) - 1n;
  process.stdout.write(ans.toString() + '\n');
}

solve();
