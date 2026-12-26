const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const a = new Array(n);
    const ord = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      ord[i] = i;
    }
    ord.sort((i, j) => a[i] - a[j]);
    if (m > (n >> 1)) {
      print(-1);
      continue;
    }
    const ops = [];
    if (m === 0) {
      let sum = 0;
      for (let i = 0; i < n - 1; i++) sum += a[ord[i]];
      if (sum < a[ord[n - 1]]) {
        print(-1);
        continue;
      }
      let cur = 0;
      let k = n - 2;
      while (k >= 0 && cur + a[ord[k]] < a[ord[n - 1]]) {
        cur += a[ord[k]];
        k--;
      }
      for (let i = 0; i < k; i++) {
        ops.push(`${ord[i] + 1} ${ord[i + 1] + 1}`);
      }
      for (let i = n - 2; i > k; i--) {
        ops.push(`${ord[i] + 1} ${ord[n - 1] + 1}`);
      }
      ops.push(`${ord[k] + 1} ${ord[n - 1] + 1}`);
    } else {
      const rem = n - 2 * m;
      for (let i = 0; i < rem; i++) {
        ops.push(`${ord[i] + 1} ${ord[i + 1] + 1}`);
      }
      for (let j = 0; j < m; j++) {
        ops.push(`${ord[n - m + j] + 1} ${ord[rem + j] + 1}`);
      }
    }
    print(ops.length);
    for (let i = 0; i < ops.length; i++) {
      print(ops[i]);
    }
  }
}

solve();
printAll();
