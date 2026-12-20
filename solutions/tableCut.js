const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const grid = new Uint8Array(n * m);
    let total = 0;
    for (let i = 0; i < n * m; i++) {
      const v = nextInt();
      grid[i] = v;
      total += v;
    }

    const target = Math.floor(total / 2);
    const prod = target * (total - target);
    out.push(prod);

    if (target === 0) {
      out.push('D'.repeat(n) + 'R'.repeat(m));
      continue;
    }

    let cur = 0;
    let rStop = 0;
    let cStop = 0;
    let found = false;
    for (let c = 0; c < m && !found; c++) {
      for (let r = n - 1; r >= 0; r--) {
        cur += grid[r * m + c];
        if (cur === target) {
          rStop = r;
          cStop = c;
          found = true;
          break;
        }
      }
    }

    const path =
      'R'.repeat(cStop) +
      'D'.repeat(rStop) +
      'R' +
      'D'.repeat(n - rStop) +
      'R'.repeat(m - cStop - 1);
    out.push(path);
  }
}

solve();
console.log(out.join('\n'));
