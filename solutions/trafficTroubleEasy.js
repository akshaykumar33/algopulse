const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const pos = new Float64Array(n);
    const spd = new Float64Array(n);
    for (let i = 0; i < n; i++) pos[i] = Number(tokens[ptr++]);
    for (let i = 0; i < n; i++) spd[i] = Number(tokens[ptr++]);
    const unhappy = new Uint8Array(n);
    const limit = k < n ? k : n;
    for (let sec = 0; sec < limit; sec++) {
      let any = false;
      for (let i = 0; i < n - 1; i++) {
        const cand = pos[i] + spd[i];
        const cap = pos[i + 1] - 1;
        const nxt = cand < cap ? cand : cap;
        if (nxt === pos[i]) {
          unhappy[i] = 1;
          any = true;
        }
        pos[i] = nxt;
      }
      pos[n - 1] += spd[n - 1];
      if (!any) break;
    }
    let cnt = 0;
    for (let i = 0; i < n; i++) cnt += unhappy[i];
    print(cnt);
  }
}

solve();
printAll();
