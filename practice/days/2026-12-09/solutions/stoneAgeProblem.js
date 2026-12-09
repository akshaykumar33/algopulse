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
  const q = nextInt();
  const a = new Int32Array(n + 1);
  const lastUpd = new Int32Array(n + 1);
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    const val = nextInt();
    a[i] = val;
    sum += val;
  }
  let gTime = 0;
  let gVal = 0;
  const out = new Array(q);
  for (let step = 1; step <= q; step++) {
    const type = nextInt();
    if (type === 1) {
      const idx = nextInt();
      const x = nextInt();
      const cur = lastUpd[idx] < gTime ? gVal : a[idx];
      sum += x - cur;
      a[idx] = x;
      lastUpd[idx] = step;
    } else {
      const x = nextInt();
      gTime = step;
      gVal = x;
      sum = n * x;
    }
    out[step - 1] = sum;
  }
  console.log(out.join('\n'));
}

solve();
