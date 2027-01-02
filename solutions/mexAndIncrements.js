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
    const freq = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      freq[nextInt()]++;
    }
    const res = new Array(n + 1);
    const extra = [];
    let fillCost = 0;
    for (let i = 0; i <= n; i++) {
      if (fillCost === -1) {
        res[i] = -1;
        continue;
      }
      res[i] = fillCost + freq[i];
      if (freq[i] > 0) {
        for (let c = 1; c < freq[i]; c++) {
          extra.push(i);
        }
      } else {
        if (extra.length === 0) {
          fillCost = -1;
        } else {
          fillCost += i - extra.pop();
        }
      }
    }
    output.push(res.join(' '));
  }
}

solve();
console.log(output.join('\n'));
