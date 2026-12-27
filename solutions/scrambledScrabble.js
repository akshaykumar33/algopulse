const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readStr = () => input[idx++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const s = readStr();
  let v = 0;
  let y = 0;
  let nn = 0;
  let gg = 0;
  let c = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === 'A' || ch === 'E' || ch === 'I' || ch === 'O' || ch === 'U') v++;
    else if (ch === 'Y') y++;
    else if (ch === 'N') nn++;
    else if (ch === 'G') gg++;
    else c++;
  }
  const minNG = nn < gg ? nn : gg;
  const baseC = c + nn + gg;
  let ans = 0;
  for (let yv = 0; yv <= y; yv++) {
    const cons = baseC + (y - yv);
    const k = Math.min(v + yv, cons >> 1);
    if (k === 0) continue;
    const p = Math.min(minNG, k * 2, cons - k * 2);
    const len = k * 3 + p;
    if (len > ans) ans = len;
  }
  print(ans);
}

solve();
printAll();
