const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const parts = s.split(/\s+/);
  const u = BigInt(parts[0]);
  const v = BigInt(parts[1]);

  if (u > v || ((v - u) & 1n) !== 0n) {
    console.log('-1');
    return;
  }
  if (v === 0n) {
    console.log('0');
    return;
  }
  if (u === v) {
    console.log('1\n' + u.toString());
    return;
  }

  const x = (v - u) >> 1n;
  if ((u & x) === 0n) {
    console.log('2\n' + (u + x).toString() + ' ' + x.toString());
  } else {
    console.log('3\n' + u.toString() + ' ' + x.toString() + ' ' + x.toString());
  }
}

solve();
