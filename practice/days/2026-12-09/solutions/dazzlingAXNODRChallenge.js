const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let pos = 0;

  function nextBigInt() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return null;
    const start = pos;
    while (pos < len && buf.charCodeAt(pos) > 32) pos++;
    return BigInt(buf.slice(start, pos));
  }

  const tVal = nextBigInt();
  if (tVal === null) return;
  const t = Number(tVal);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = nextBigInt();
    const rem = n % 4n;
    if (rem === 0n) out.push((n + 3n).toString());
    else if (rem === 1n) out.push(n.toString());
    else out.push('3');
  }

  console.log(out.join('\n'));
}

solve();
