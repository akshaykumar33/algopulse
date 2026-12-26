const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);
const nextStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    let cnt = 0;
    let minR = n, maxR = -1;
    let minC = n, maxC = -1;
    let minD = 2 * n, maxD = -2 * n;
    let minS = 2 * n, maxS = -2 * n;
    for (let r = 0; r < n; r++) {
      const row = nextStr();
      for (let c = 0; c < n; c++) {
        if (row.charCodeAt(c) === 35) {
          cnt++;
          if (r < minR) minR = r;
          if (r > maxR) maxR = r;
          if (c < minC) minC = c;
          if (c > maxC) maxC = c;
          const d = r - c;
          const s = r + c;
          if (d < minD) minD = d;
          if (d > maxD) maxD = d;
          if (s < minS) minS = s;
          if (s > maxS) maxS = s;
        }
      }
    }
    if (cnt === 0 || (maxR - minR <= 1 && maxC - minC <= 1) || maxD - minD <= 1 || maxS - minS <= 1) {
      print('YES');
    } else {
      print('NO');
    }
  }
}

solve();
printAll();
