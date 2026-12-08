const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const a = [];
  for (let i = 0; i < n; i++) {
    const row = new Int32Array(m);
    for (let j = 0; j < m; j++) {
      row[j] = parseInt(tokens[ptr++], 10);
    }
    a.push(row);
  }

  function ok(c1, c2) {
    for (let i = 0; i < n; i++) {
      const row = a[i];
      let diff = 0;
      for (let j = 0; j < m; j++) {
        let col = j;
        if (j === c1) col = c2;
        else if (j === c2) col = c1;
        if (row[col] !== j + 1) diff++;
      }
      if (diff > 2) return false;
    }
    return true;
  }

  if (ok(0, 0)) {
    console.log('YES');
    return;
  }
  for (let c1 = 0; c1 < m; c1++) {
    for (let c2 = c1 + 1; c2 < m; c2++) {
      if (ok(c1, c2)) {
        console.log('YES');
        return;
      }
    }
  }
  console.log('NO');
}

solve();
