const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;
const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const isq = (v) => {
    let s = Math.floor(Math.sqrt(v));
    while (s * s > v) s--;
    while ((s + 1) * (s + 1) <= v) s++;
    return s;
  };
  const inside = (R) => {
    let cnt = 0;
    const lim = R * R - 1;
    for (let x = -(R - 1); x <= R - 1; x++) cnt += 2 * isq(lim - x * x) + 1;
    return cnt;
  };
  for (let t = 0; t < T; t++) {
    const r = readInt();
    print(inside(r + 1) - inside(r));
  }
}

solve();
printAll();
