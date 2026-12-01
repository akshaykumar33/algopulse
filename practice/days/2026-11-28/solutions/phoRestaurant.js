const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  let ans = 0, z = 0, o = 0, has0 = false, has1 = false;
  let to0 = Infinity, to1 = Infinity;
  for (let i = 0; i < n; i++) {
    const s = readLine().trim();
    let c1 = 0;
    for (let j = 0; j < s.length; j++) if (s.charCodeAt(j) === 49) c1++;
    const c0 = s.length - c1;
    if (c0) has0 = true;
    if (c1) has1 = true;
    if (c0 >= c1) {
      ans += c1;
      z++;
      to1 = Math.min(to1, c0 - c1);
    } else {
      ans += c0;
      o++;
      to0 = Math.min(to0, c1 - c0);
    }
  }
  if (has1 && o === 0) ans += to1;
  else if (has0 && z === 0) ans += to0;
  print(ans);
}

solve();
printAll();
