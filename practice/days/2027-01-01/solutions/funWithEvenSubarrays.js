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
    const target = a[n - 1];
    let i = n - 1;
    let ops = 0;
    while (i >= 0) {
      while (i >= 0 && a[i] === target) i--;
      if (i < 0) break;
      const len = n - 1 - i;
      ops++;
      i -= len;
    }
    output.push(ops);
  }
}

solve();
console.log(output.join('\n'));
