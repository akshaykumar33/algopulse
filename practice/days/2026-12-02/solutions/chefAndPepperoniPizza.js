const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readToken = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
};

const readInt = () => parseInt(readToken(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const half = n >> 1;
    const d = new Int32Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const row = readToken();
      let left = 0;
      let right = 0;
      for (let j = 0; j < half; j++) {
        if (row.charCodeAt(j) === 49) left++;
      }
      for (let j = half; j < n; j++) {
        if (row.charCodeAt(j) === 49) right++;
      }
      d[i] = left - right;
      total += d[i];
    }
    let ans = total < 0 ? -total : total;
    for (let i = 0; i < n; i++) {
      const cur = total - 2 * d[i];
      const absCur = cur < 0 ? -cur : cur;
      if (absCur < ans) ans = absCur;
    }
    print(ans);
  }
}

solve();
printAll();
