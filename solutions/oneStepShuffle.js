const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();

    let dp0_2 = 0;
    let dp1_2 = 0;
    let dp0_1 = 0;
    let dp1_1 = Infinity;

    for (let i = 1; i < n; i++) {
      let ndp0 = dp0_1 + Math.abs(a[i - 1] - a[i]);
      if (i >= 2) {
        const cand = dp1_1 + Math.abs(a[i - 2] - a[i]);
        if (cand < ndp0) ndp0 = cand;
      }

      let ndp1 = Math.abs(a[i] - a[i - 1]);
      if (i >= 2) {
        let base = dp0_2 + Math.abs(a[i - 2] - a[i]);
        if (i >= 3) {
          const cand2 = dp1_2 + Math.abs(a[i - 3] - a[i]);
          if (cand2 < base) base = cand2;
        }
        ndp1 += base;
      }

      dp0_2 = dp0_1;
      dp1_2 = dp1_1;
      dp0_1 = ndp0;
      dp1_1 = ndp1;
    }

    print(dp0_1 < dp1_1 ? dp0_1 : dp1_1);
  }
}

solve();
printAll();
