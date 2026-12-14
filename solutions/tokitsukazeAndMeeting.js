const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    const nm = n * m;

    const colHas = new Uint8Array(m);
    const dpRow = new Int32Array(nm);
    const res = new Int32Array(nm);

    let goodCols = 0;
    let lastOne = -1000000000;
    let colIdx = 0;

    for (let i = 0; i < nm; i++) {
      if (s.charCodeAt(i) === 49) {
        lastOne = i;
        if (colHas[colIdx] === 0) {
          colHas[colIdx] = 1;
          goodCols++;
        }
      }
      const r0 = lastOne >= i - m + 1 ? 1 : 0;
      const rows = r0 + (i >= m ? dpRow[i - m] : 0);
      dpRow[i] = rows;
      res[i] = rows + goodCols;
      colIdx++;
      if (colIdx === m) colIdx = 0;
    }

    out.push(res.join(' '));
  }

  console.log(out.join('\n'));
}

solve();
