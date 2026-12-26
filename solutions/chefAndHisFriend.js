const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

function areaAbove(T1, T2, d) {
  if (d >= T2) return 0;
  const h = T2 - d;
  const xMax = T1 < h ? T1 : h;
  return xMax * (h + (h - xMax)) * 0.5;
}

const out = [];
const print = (v) => out.push(v);

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const T1 = nextInt();
    const T2 = nextInt();
    const t1 = nextInt();
    const t2 = nextInt();
    const total = T1 * T2;
    const miss = areaAbove(T1, T2, t1) + areaAbove(T2, T1, t2);
    print(((total - miss) / total).toFixed(6));
  }
}

solve();
console.log(out.join('\n'));
