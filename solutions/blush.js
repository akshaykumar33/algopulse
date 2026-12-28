'use strict';
const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => Number(input[idx++]);
const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const a = readInt();
    const x = readInt();
    const k = readInt();
    if (k === 0) {
      let lead = a - 1;
      let rounds = 0;
      let step = 1;
      while (step - x <= lead) {
        lead -= step - x;
        rounds++;
        step *= 2;
      }
      output.push(a + rounds * x);
      continue;
    }
    let rounds = k;
    let lead = (a - 1) + k * (x - 1);
    let step = 1;
    let p = 0;
    while (true) {
      const cnt = p === 0 ? 1 : k + 1;
      if (step <= x) {
        rounds += cnt;
        lead += cnt * (x - step);
      } else {
        const cost = step - x;
        const take = Math.floor(lead / cost);
        if (take < cnt) {
          rounds += take;
          lead -= take * cost;
          break;
        }
        rounds += cnt;
        lead -= cnt * cost;
      }
      step *= 2;
      p++;
    }
    output.push(a + rounds * x);
  }
}
solve();
console.log(output.join('\n'));
