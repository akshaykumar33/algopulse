const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

const out = [];
const print = (v) => out.push(v);

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const seen = new Set();
    const edges = [];
    for (let i = 0; i < m; i++) {
      let u = nextInt();
      let v = nextInt();
      if (u === v) continue;
      if (u > v) {
        const tmp = u;
        u = v;
        v = tmp;
      }
      const key = u * 100 + v;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([u, v]);
      }
    }
    if (edges.length <= 1) {
      print('YES');
    } else if (edges.length === 2) {
      const [a, b] = edges[0];
      const [c, d] = edges[1];
      if (a === c || a === d || b === c || b === d) print('YES');
      else print('NO');
    } else {
      print('NO');
    }
  }
}

solve();
console.log(out.join('\n'));
