const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextInt = () => Number(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const p = new Int32Array(n + 1);
    for (let i = 2; i <= n; i++) p[i] = nextInt();
    const l = new Float64Array(n + 1);
    const r = new Float64Array(n + 1);
    for (let i = 1; i <= n; i++) {
      l[i] = nextInt();
      r[i] = nextInt();
    }
    const sum = new Float64Array(n + 1);
    let ans = 0;
    for (let i = n; i >= 1; i--) {
      let give = sum[i];
      if (give < l[i]) {
        ans++;
        give = r[i];
      } else if (give > r[i]) {
        give = r[i];
      }
      if (i > 1) sum[p[i]] += give;
    }
    print(ans);
  }
}

solve();
printAll();
