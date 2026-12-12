const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const p = readInt();
    const f = readInt();
    let cs = readInt();
    let cw = readInt();
    let s = readInt();
    let w = readInt();
    if (s > w) {
      let tmp = s; s = w; w = tmp;
      tmp = cs; cs = cw; cw = tmp;
    }
    const lim = Math.min(cs, Math.floor(p / s));
    let ans = 0;
    for (let x = 0; x <= lim; x++) {
      const y = Math.min(cw, Math.floor((p - x * s) / w));
      const xf = Math.min(cs - x, Math.floor(f / s));
      const yf = Math.min(cw - y, Math.floor((f - xf * s) / w));
      const tot = x + y + xf + yf;
      if (tot > ans) ans = tot;
    }
    print(ans);
  }
}

solve();
printAll();
