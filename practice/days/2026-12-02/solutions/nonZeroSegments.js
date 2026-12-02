const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const n = readInt();
  const seen = new Set([0]);
  let sum = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const x = readInt();
    sum += x;
    if (seen.has(sum)) {
      ans++;
      seen.clear();
      seen.add(0);
      sum = x;
    }
    seen.add(sum);
  }
  print(ans);
}

solve();
printAll();
