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
    const maxV = 2 * n + 1;
    const parent = new Int32Array(maxV);
    for (let i = 1; i < maxV; i++) parent[i] = i;
    const find = (x) => {
      let r = x;
      while (parent[r] !== r) r = parent[r];
      while (parent[x] !== r) {
        const nx = parent[x];
        parent[x] = r;
        x = nx;
      }
      return r;
    };
    const chosen = [];
    for (let i = 1; i <= n; i++) {
      const a = nextInt();
      const b = nextInt();
      const ra = find(a);
      const rb = find(b);
      if (ra !== rb) {
        parent[ra] = rb;
        chosen.push(i);
      }
    }
    out.push(String(chosen.length));
    out.push(chosen.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
