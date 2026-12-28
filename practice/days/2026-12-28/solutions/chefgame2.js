const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MOD = 747474747n;
  const BASE = 100000000;
  const T = readInt();

  for (let t = 0; t < T; t++) {
    const n = readInt();
    const d = readInt();
    const coords = new Int32Array(n * d);
    for (let i = 0; i < n * d; i++) coords[i] = readInt();

    if (n <= 1) {
      print(1);
      continue;
    }

    const vis = new Uint8Array(n);
    const bestHi = new Float64Array(n);
    const bestLo = new Float64Array(n);
    bestHi.fill(-1);
    bestLo.fill(-1);

    let ans = 1n;
    let u = 0;
    vis[0] = 1;

    for (let step = 1; step < n; step++) {
      const baseU = u * d;
      let nextU = -1;
      let maxHi = -1;
      let maxLo = -1;

      for (let v = 0; v < n; v++) {
        if (vis[v]) continue;
        const baseV = v * d;
        let hi = 0;
        let lo = 0;
        for (let k = 0; k < d; k++) {
          let delta = coords[baseU + k] - coords[baseV + k];
          if (delta < 0) delta = -delta;
          const a = (delta / 10000) | 0;
          const b = delta - a * 10000;
          hi += a * a;
          lo += b * b + 2 * a * b * 10000;
        }
        hi += Math.floor(lo / BASE);
        lo %= BASE;

        if (hi > bestHi[v] || (hi === bestHi[v] && lo > bestLo[v])) {
          bestHi[v] = hi;
          bestLo[v] = lo;
        }
        if (bestHi[v] > maxHi || (bestHi[v] === maxHi && bestLo[v] > maxLo)) {
          maxHi = bestHi[v];
          maxLo = bestLo[v];
          nextU = v;
        }
      }

      if (nextU === -1) break;
      vis[nextU] = 1;
      u = nextU;

      if (maxHi > 0 || maxLo > 0) {
        const w = (BigInt(maxHi) * BigInt(BASE) + BigInt(maxLo)) % MOD;
        ans = (ans * w) % MOD;
      }
    }

    print(ans.toString());
  }
}

solve();
printAll();
