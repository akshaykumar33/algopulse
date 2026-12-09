const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return null;
    let res = 0;
    while (pos < len && buf[pos] > 32) {
      res = res * 10 + (buf[pos] - 48);
      pos++;
    }
    return res;
  }
  const n = nextInt();
  if (n === null) return;
  const m = nextInt();
  const rowUsed = new Uint8Array(n + 1);
  const colUsed = new Uint8Array(n + 1);
  let remRows = n;
  let remCols = n;
  const out = new Array(m);
  for (let i = 0; i < m; i++) {
    const x = nextInt();
    const y = nextInt();
    if (!rowUsed[x]) {
      rowUsed[x] = 1;
      remRows--;
    }
    if (!colUsed[y]) {
      colUsed[y] = 1;
      remCols--;
    }
    out[i] = remRows * remCols;
  }
  console.log(out.join(' '));
}

solve();
