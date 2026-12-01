const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;

  const n = parseInt(tokens[ptr++], 10);
  const k = parseInt(tokens[ptr++], 10);
  const a = new Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = parseInt(tokens[ptr++], 10);
  }

  const out = [];
  let count = 0;

  for (let len = 1; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const subsequence = [];
      for (let j = 0; j < len; j++) {
        subsequence.push(a[i + j]);
      }
      out.push(subsequence.length + ' ' + subsequence.join(' '));
      count++;
      if (count === k) {
        console.log(out.join('\n'));
        return;
      }
    }
  }
}

solve();
