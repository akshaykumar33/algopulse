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
    if (a[n - 2] > a[n - 1]) {
      output.push(-1);
      continue;
    }
    if (a[n - 1] < 0) {
      let sorted = true;
      for (let i = 0; i < n - 1; i++) {
        if (a[i] > a[i + 1]) {
          sorted = false;
          break;
        }
      }
      output.push(sorted ? 0 : -1);
      continue;
    }
    output.push(n - 2);
    for (let i = 1; i <= n - 2; i++) {
      output.push(`${i} ${n - 1} ${n}`);
    }
  }
}

solve();
console.log(output.join('\n'));
