const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAXN = 100000;
const lpf = new Int32Array(MAXN + 1);
for (let i = 2; i <= MAXN; i++) {
  if (lpf[i] === 0) {
    for (let j = i; j <= MAXN; j += i) {
      lpf[j] = i;
    }
  }
}

const buckets = new Array(MAXN + 1);

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const touched = [];
    for (let i = 2; i <= n; i++) {
      const p = lpf[i];
      if (!buckets[p]) {
        buckets[p] = [];
        touched.push(p);
      }
      buckets[p].push(i);
    }
    const ans = new Int32Array(n + 1);
    ans[1] = 1;
    for (let k = 0; k < touched.length; k++) {
      const p = touched[k];
      const g = buckets[p];
      const len = g.length;
      for (let i = 0; i < len; i++) {
        ans[g[i]] = g[(i + 1) % len];
      }
      buckets[p] = null;
    }
    const res = new Array(n);
    for (let i = 1; i <= n; i++) res[i - 1] = ans[i];
    print(res.join(' '));
  }
}

solve();
printAll();
