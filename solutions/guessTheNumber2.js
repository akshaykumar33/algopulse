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
    const A = nextInt();
    const M = nextInt();
    const ans = [];
    const lim = Math.floor(Math.sqrt(M));
    for (let i = 1; i <= lim; i++) {
      if (M % i !== 0) continue;
      const d1 = i;
      const q1 = M / d1;
      if (q1 > 1 && (q1 - 1) % A === 0) {
        ans.push((M - d1) / A);
      }
      const d2 = M / i;
      if (d2 !== d1) {
        const q2 = d1;
        if (q2 > 1 && (q2 - 1) % A === 0) {
          ans.push((M - d2) / A);
        }
      }
    }
    ans.sort((a, b) => a - b);
    print(String(ans.length));
    print(ans.join(' '));
  }
}

solve();
console.log(out.join('\n'));
