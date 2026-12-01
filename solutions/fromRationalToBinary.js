const fs = require('fs');
const buf = fs.readFileSync(0);
const len = buf.length;
let ptr = 0;

function nextToken() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  const start = ptr;
  while (ptr < len && buf[ptr] > 32) ptr++;
  return buf.toString('ascii', start, ptr);
}

function solve() {
  const tStr = nextToken();
  if (!tStr) return;
  const T = parseInt(tStr, 10);
  const out = new Array(T);
  for (let tc = 0; tc < T; tc++) {
    nextToken();
    const b = BigInt(nextToken());
    out[tc] = (b & (b - 1n)) === 0n ? 'Yes' : 'No';
  }
  console.log(out.join('\n'));
}

solve();
