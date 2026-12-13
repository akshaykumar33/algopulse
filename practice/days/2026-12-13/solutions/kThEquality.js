const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const pow10 = [1, 10, 100, 1000, 10000, 100000, 1000000];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const A = parseInt(tokens[ptr++], 10);
    const B = parseInt(tokens[ptr++], 10);
    const C = parseInt(tokens[ptr++], 10);
    let k = Number(tokens[ptr++]);
    const minA = pow10[A - 1];
    const maxA = pow10[A] - 1;
    const minB = pow10[B - 1];
    const maxB = pow10[B] - 1;
    const minC = pow10[C - 1];
    const maxC = pow10[C] - 1;
    let ans = '-1';
    for (let a = minA; a <= maxA; a++) {
      const lo = minB > minC - a ? minB : minC - a;
      const hi = maxB < maxC - a ? maxB : maxC - a;
      if (lo <= hi) {
        const cnt = hi - lo + 1;
        if (k <= cnt) {
          const b = lo + k - 1;
          ans = a + ' + ' + b + ' = ' + (a + b);
          break;
        }
        k -= cnt;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
