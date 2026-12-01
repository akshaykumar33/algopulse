const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;

  let a = [];
  let b = [];
  if (tokens.length === 4 && parseInt(tokens[0], 10) > 1 && tokens[1].length === parseInt(tokens[0], 10)) {
    for (let i = 0; i < tokens[1].length; i++) a.push(tokens[1].charCodeAt(i) - 48);
    for (let i = 0; i < tokens[3].length; i++) b.push(tokens[3].charCodeAt(i) - 48);
  } else {
    let ptr = 0;
    const n = parseInt(tokens[ptr++], 10);
    for (let i = 0; i < n; i++) a.push(Number(tokens[ptr++]));
    const m = parseInt(tokens[ptr++], 10);
    for (let i = 0; i < m; i++) b.push(Number(tokens[ptr++]));
  }

  const n = a.length;
  const m = b.length;
  const dp = new Int32Array(m);

  for (let i = 0; i < n; i++) {
    let cur = 0;
    const x = a[i];
    for (let j = 0; j < m; j++) {
      if (x === b[j]) {
        if (cur + 1 > dp[j]) dp[j] = cur + 1;
      } else if (b[j] < x) {
        if (dp[j] > cur) cur = dp[j];
      }
    }
  }

  let bestLen = 0;
  for (let j = 0; j < m; j++) {
    if (dp[j] > bestLen) bestLen = dp[j];
  }
  console.log(bestLen);
}

solve();
