const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const output = [];
function solve() {
  const T = readInt();
  const minV = new Array(32);
  const maxV = new Array(32);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    for (let l = 0; l < 32; l++) {
      minV[l] = 0;
      maxV[l] = 0;
    }
    for (let i = 0; i < n; i++) {
      const x = readInt();
      const l = 32 - Math.clz32(x);
      if (minV[l] === 0 || x < minV[l]) minV[l] = x;
      if (x > maxV[l]) maxV[l] = x;
    }
    let ans = 0n;
    const lens = [];
    for (let l = 1; l <= 30; l++) {
      if (minV[l] !== 0) lens.push(l);
    }
    for (let i = 0; i < lens.length; i++) {
      const lx = lens[i];
      const mx = BigInt(maxV[lx]);
      const px = (1n << BigInt(lx)) - 1n;
      for (let j = 0; j < lens.length; j++) {
        const ly = lens[j];
        const my = BigInt(minV[ly]);
        const py = (1n << BigInt(ly)) - 1n;
        const val = mx * py - my * px;
        if (val > ans) ans = val;
      }
    }
    output.push(ans.toString());
  }
}

solve();
console.log(output.join('\n'));
