const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  let p = readInt() - 1;
  const s = readStr();
  const half = n >> 1;
  if (p >= half) p = n - 1 - p;

  let ans = 0;
  let l = -1;
  let r = -1;
  for (let i = 0; i < half; i++) {
    const c1 = s.charCodeAt(i);
    const c2 = s.charCodeAt(n - 1 - i);
    if (c1 !== c2) {
      const d = Math.abs(c1 - c2);
      ans += Math.min(d, 26 - d);
      if (l === -1) l = i;
      r = i;
    }
  }

  if (l !== -1) {
    ans += Math.min(Math.abs(p - l), Math.abs(p - r)) + (r - l);
  }
  print(ans);
}

solve();
printAll();
