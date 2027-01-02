const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    if (n === 3 && a[1] % 2 === 1) {
      output.push(-1);
      continue;
    }
    let hasGe2 = false;
    let ops = 0;
    for (let i = 1; i < n - 1; i++) {
      if (a[i] >= 2) hasGe2 = true;
      ops += Math.ceil(a[i] / 2);
    }
    output.push(hasGe2 ? ops : -1);
  }
}

solve();
console.log(output.join('\n'));
