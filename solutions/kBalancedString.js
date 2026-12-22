const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  const INF = 1e9;
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const s = readStr();
    let ans = 0;

    for (let r = 0; r < k; r++) {
      const b0 = s.charCodeAt(r) - 48;
      if (r + k >= n) {
        ans += b0;
        continue;
      }
      let dp0 = b0;
      let dp1Iso = 1 - b0;
      let dp1Ok = INF;

      for (let idx = r + k; idx < n; idx += k) {
        const b = s.charCodeAt(idx) - 48;
        const c0 = b;
        const c1 = 1 - b;
        const ndp0 = (dp0 < dp1Ok ? dp0 : dp1Ok) + c0;
        const ndp1Iso = dp0 + c1;
        const ndp1Ok = (dp1Iso < dp1Ok ? dp1Iso : dp1Ok) + c1;
        dp0 = ndp0;
        dp1Iso = ndp1Iso;
        dp1Ok = ndp1Ok;
      }

      ans += dp0 < dp1Ok ? dp0 : dp1Ok;
    }

    print(ans);
  }
}

solve();
printAll();
