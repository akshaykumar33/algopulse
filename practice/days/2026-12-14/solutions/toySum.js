const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const S = 1000000;
  const inX = new Uint8Array(S + 1);
  for (let i = 0; i < n; i++) {
    inX[parseInt(tokens[ptr++], 10)] = 1;
  }

  const y = [];
  let needPairs = 0;
  for (let i = 1; i <= S >> 1; i++) {
    const j = S + 1 - i;
    if (inX[i] && inX[j]) {
      needPairs++;
    } else if (inX[i]) {
      y.push(j);
    } else if (inX[j]) {
      y.push(i);
    }
  }

  for (let i = 1; i <= S >> 1 && needPairs > 0; i++) {
    const j = S + 1 - i;
    if (!inX[i] && !inX[j]) {
      y.push(i);
      y.push(j);
      needPairs--;
    }
  }

  console.log(y.length + '\n' + y.join(' '));
}

solve();
