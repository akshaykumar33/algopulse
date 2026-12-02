const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const e = readInt();
    const h = readInt();
    const a = readInt();
    const b = readInt();
    const c = readInt();
    const maxC = n < e ? (n < h ? n : h) : (e < h ? e : h);
    let ans = Infinity;
    for (let cakes = 0; cakes <= maxC; cakes++) {
      const rem = n - cakes;
      const maxO = (e - cakes) >> 1;
      const maxM = Math.floor((h - cakes) / 3);
      if (maxO + maxM < rem) continue;
      let om;
      if (a <= b) {
        om = rem < maxO ? rem : maxO;
      } else {
        const need = rem - maxM;
        om = need > 0 ? need : 0;
      }
      const mk = rem - om;
      const cost = cakes * c + om * a + mk * b;
      if (cost < ans) ans = cost;
    }
    print(ans === Infinity ? -1 : ans);
  }
}

solve();
printAll();
