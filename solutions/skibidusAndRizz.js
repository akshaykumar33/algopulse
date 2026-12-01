const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    let n = parseInt(tokens[ptr++], 10);
    let m = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);

    if (k > Math.max(n, m) || k < Math.abs(n - m)) {
      out.push('-1');
      continue;
    }

    const ans = [];
    if (n >= m) {
      for (let i = 0; i < k; i++) ans.push('0');
      n -= k;
      while (m > 0 || n > 0) {
        if (m > 0) {
          ans.push('1');
          m--;
        }
        if (n > 0) {
          ans.push('0');
          n--;
        }
      }
    } else {
      for (let i = 0; i < k; i++) ans.push('1');
      m -= k;
      while (n > 0 || m > 0) {
        if (n > 0) {
          ans.push('0');
          n--;
        }
        if (m > 0) {
          ans.push('1');
          m--;
        }
      }
    }

    out.push(ans.join(''));
  }

  console.log(out.join('\n'));
}

solve();
