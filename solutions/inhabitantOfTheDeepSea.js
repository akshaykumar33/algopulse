const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = nextInt();
    const a = new Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      total += a[i];
    }
    if (k >= total) {
      out.push(n);
      continue;
    }
    let leftK = Math.floor((k + 1) / 2);
    let rightK = Math.floor(k / 2);
    let sunk = 0;
    for (let i = 0; i < n; i++) {
      if (leftK >= a[i]) {
        leftK -= a[i];
        sunk++;
      } else {
        break;
      }
    }
    for (let i = n - 1; i >= 0; i--) {
      if (rightK >= a[i]) {
        rightK -= a[i];
        sunk++;
      } else {
        break;
      }
    }
    out.push(sunk);
  }
}

solve();
console.log(out.join('\n'));
