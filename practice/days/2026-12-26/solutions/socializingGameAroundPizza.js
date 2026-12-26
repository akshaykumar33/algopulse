const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

const MAXN = 10000;
const G = new Int32Array(MAXN + 1);
const seen = new Int32Array(256);

for (let n = 2; n <= 300; n++) {
  const half = (n - 2) >> 1;
  for (let a = 0; a <= half; a++) {
    const v = G[a] ^ G[n - 2 - a];
    if (v < 256) seen[v] = n;
  }
  let g = 0;
  while (seen[g] === n) g++;
  G[n] = g;
}

const out = [];
const print = (v) => out.push(v);

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    let n = nextInt();
    while (n > 200) n -= 34;
    print(G[n] > 0 ? 'Arjuna' : 'Bhima');
  }
}

solve();
console.log(out.join('\n'));
