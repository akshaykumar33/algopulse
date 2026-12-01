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
  const n = readInt();
  const a = readIntArray();
  const sq = [], ns = [];
  for (const x of a) {
    let r = Math.floor(Math.sqrt(x));
    while (r * r > x) r--;
    while ((r + 1) * (r + 1) <= x) r++;
    if (r * r === x) sq.push(x === 0 ? 2 : 1);
    else ns.push(Math.min(x - r * r, (r + 1) * (r + 1) - x));
  }
  const h = n / 2;
  let ans = 0;
  if (sq.length > h) {
    sq.sort((p, q) => p - q);
    for (let i = 0; i < sq.length - h; i++) ans += sq[i];
  } else if (ns.length > h) {
    ns.sort((p, q) => p - q);
    for (let i = 0; i < ns.length - h; i++) ans += ns[i];
  }
  print(ans);
}

solve();
printAll();
