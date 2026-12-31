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
  for (let t = 0; t < T; t++) {
    const parts = readLine().trim().split(/\s+/);
    const n = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    let r = parseInt(parts[2], 10) - 1;
    let c = parseInt(parts[3], 10) - 1;
    const tr = parseInt(parts[4], 10) - 1;
    const tc = parseInt(parts[5], 10) - 1;
    const d = parts[6];
    let dr = d[0] === 'D' ? 1 : -1;
    let dc = d[1] === 'R' ? 1 : -1;

    const vis = new Uint8Array(n * m);
    let bounces = 0;
    let ans = -1;

    while (true) {
      if (r === tr && c === tc) {
        ans = bounces;
        break;
      }
      const dir = (dr === 1 ? 2 : 0) | (dc === 1 ? 1 : 0);
      const cell = r * m + c;
      const bit = 1 << dir;
      if (vis[cell] & bit) break;
      vis[cell] |= bit;

      let bounced = false;
      if (r + dr < 0 || r + dr >= n) {
        dr = -dr;
        bounced = true;
      }
      if (c + dc < 0 || c + dc >= m) {
        dc = -dc;
        bounced = true;
      }
      if (bounced) bounces++;
      r += dr;
      c += dc;
    }

    print(ans);
  }
}

solve();
printAll();
