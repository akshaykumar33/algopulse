const fs = require('fs');
const data = fs.readFileSync(0);
let pos = 0;
const nextInt = () => {
  while (pos < data.length && data[pos] <= 32) pos++;
  let x = 0;
  while (pos < data.length && data[pos] > 32) x = x * 10 + (data[pos++] - 48);
  return x;
};

function solve() {
  if (!data.length) return;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt(), k = nextInt(), d = nextInt();
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = nextInt();
    const v = new Int32Array(k);
    for (let i = 0; i < k; i++) v[i] = nextInt();
    const lim = Math.min(d, 2 * n + 1);
    let best = 0;
    for (let t = 1; t <= lim; t++) {
      let c = 0;
      for (let i = 1; i <= n; i++) if (a[i] === i) c++;
      const total = c + ((d - t) >> 1);
      if (total > best) best = total;
      const b = v[(t - 1) % k];
      for (let i = 1; i <= b; i++) a[i]++;
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
