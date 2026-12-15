'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 3 || tokens[0] === '') return;
  const n = parseInt(tokens[0], 10);
  const a = tokens[1];
  const b = tokens[2];
  let ans = 0;
  for (let i = 0; i < Math.floor(n / 2); i++) {
    const j = n - 1 - i;
    const a1 = a[i], a2 = a[j], b1 = b[i], b2 = b[j];
    if ((a1 === a2 && b1 === b2) || (a1 === b1 && a2 === b2) || (a1 === b2 && a2 === b1)) {
      continue;
    }
    if (b1 === b2 || a1 === b1 || a1 === b2 || a2 === b1 || a2 === b2) {
      ans += 1;
    } else {
      ans += 2;
    }
  }
  if (n % 2 === 1) {
    const m = Math.floor(n / 2);
    if (a[m] !== b[m]) ans++;
  }
  console.log(ans);
}

solve();
