const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const deg = new Int32Array(n + 1);
    const u = new Int32Array(n - 1);
    const v = new Int32Array(n - 1);
    for (let i = 0; i < n - 1; i++) {
      const x = nextInt();
      const y = nextInt();
      u[i] = x;
      v[i] = y;
      deg[x]++;
      deg[y]++;
    }
    if (n <= 2) {
      out.push('0');
      continue;
    }
    let leaves = 0;
    for (let i = 1; i <= n; i++) {
      if (deg[i] === 1) leaves++;
    }
    const leafAdj = new Int32Array(n + 1);
    for (let i = 0; i < n - 1; i++) {
      if (deg[u[i]] === 1) leafAdj[v[i]]++;
      if (deg[v[i]] === 1) leafAdj[u[i]]++;
    }
    let ans = leaves;
    for (let i = 1; i <= n; i++) {
      const cost = leaves - (deg[i] === 1 ? 1 : 0) - leafAdj[i];
      if (cost < ans) ans = cost;
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
