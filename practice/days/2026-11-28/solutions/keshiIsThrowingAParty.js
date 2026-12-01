const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;
const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n), b = new Array(n);
    for (let i = 0; i < n; i++) {
      const s = readLine().trim();
      const p = s.indexOf(' ');
      a[i] = +s.slice(0, p);
      b[i] = +s.slice(p + 1);
    }
    const ok = (k) => {
      let cnt = 0;
      for (let i = 0; i < n && cnt < k; i++) {
        if (b[i] >= cnt && a[i] >= k - 1 - cnt) cnt++;
      }
      return cnt >= k;
    };
    let lo = 1, hi = n;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (ok(mid)) lo = mid;
      else hi = mid - 1;
    }
    print(lo);
  }
}

solve();
printAll();
