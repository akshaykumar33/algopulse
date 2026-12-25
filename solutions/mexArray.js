const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const cnt = new Int32Array(n + 2);
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (v <= n) cnt[v]++;
    }
    const pos = [];
    let cur = cnt[0];
    let used = 0;
    for (let i = 1; i <= n + 1; i++) {
      while (cur > cnt[i]) {
        pos.push(i);
        used += i;
        cur--;
      }
    }
    pos.reverse();
    const zeros = n - used;
    for (let i = 0; i < zeros; i++) pos.push(0);
    print(pos.length);
    print(pos.join(' '));
  }
}

solve();
printAll();
