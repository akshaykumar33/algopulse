const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    const x = a[0];
    let ans = n;
    let last = -1;
    let diff = false;
    for (let i = 0; i < n; i++) {
      if (a[i] !== x) {
        diff = true;
        const len = i - last - 1;
        if (len < ans) ans = len;
        last = i;
      }
    }
    if (!diff) {
      out.push(-1);
    } else {
      const tail = n - last - 1;
      if (tail < ans) ans = tail;
      out.push(ans);
    }
  }
}

solve();
console.log(out.join('\n'));
