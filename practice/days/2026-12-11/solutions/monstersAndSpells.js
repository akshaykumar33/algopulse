const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const k = new Int32Array(n);
    const h = new Int32Array(n);
    for (let i = 0; i < n; i++) k[i] = readInt();
    for (let i = 0; i < n; i++) h[i] = readInt();

    let rEnd = k[n - 1];
    let lStart = k[n - 1] - h[n - 1] + 1;
    let ans = 0n;

    for (let i = n - 2; i >= 0; i--) {
      const curEnd = k[i];
      const curStart = k[i] - h[i] + 1;
      if (curEnd >= lStart) {
        if (curStart < lStart) lStart = curStart;
      } else {
        const len = BigInt(rEnd - lStart + 1);
        ans += (len * (len + 1n)) / 2n;
        rEnd = curEnd;
        lStart = curStart;
      }
    }

    const len = BigInt(rEnd - lStart + 1);
    ans += (len * (len + 1n)) / 2n;
    print(ans.toString());
  }
}

solve();
printAll();
