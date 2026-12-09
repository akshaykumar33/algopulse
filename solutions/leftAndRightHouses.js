const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = tokens[ptr++];
    let onesRight = 0;
    for (let i = 0; i < n; i++) {
      if (a.charCodeAt(i) === 49) onesRight++;
    }
    let zerosLeft = 0;
    let bestDist = n + 5;
    let bestIdx = 0;
    if (onesRight * 2 >= n) {
      bestDist = n;
      bestIdx = 0;
    }
    for (let i = 1; i <= n; i++) {
      if (a.charCodeAt(i - 1) === 48) zerosLeft++;
      else onesRight--;
      if (zerosLeft * 2 >= i && onesRight * 2 >= n - i) {
        const d = Math.abs(n - 2 * i);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
    }
    out.push(bestIdx);
  }
  console.log(out.join('\n'));
}

solve();
