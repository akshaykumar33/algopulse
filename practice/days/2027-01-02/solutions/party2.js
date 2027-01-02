const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextInt = () => Number(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = nextInt();
    const deg = new Int32Array(n + 1);
    const eu = new Int32Array(m);
    const ev = new Int32Array(m);
    for (let i = 0; i < m; i++) {
      const u = nextInt();
      const v = nextInt();
      eu[i] = u;
      ev[i] = v;
      deg[u]++;
      deg[v]++;
    }
    if (m % 2 === 0) {
      print(0);
      continue;
    }
    let ans = 1e9;
    for (let i = 1; i <= n; i++) {
      if (deg[i] % 2 === 1 && a[i] < ans) ans = a[i];
    }
    for (let i = 0; i < m; i++) {
      const u = eu[i];
      const v = ev[i];
      if (deg[u] % 2 === 0 && deg[v] % 2 === 0) {
        const s = a[u] + a[v];
        if (s < ans) ans = s;
      }
    }
    print(ans);
  }
}

solve();
printAll();
