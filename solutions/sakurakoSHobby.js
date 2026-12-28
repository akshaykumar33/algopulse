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
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const p = readIntArray();
    const s = readLine().trim();
    const vis = new Uint8Array(n);
    const ans = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      if (vis[i]) continue;
      const cycle = [];
      let cur = i;
      let black = 0;
      while (!vis[cur]) {
        vis[cur] = 1;
        cycle.push(cur);
        if (s.charCodeAt(cur) === 48) black++;
        cur = p[cur] - 1;
      }
      for (let j = 0; j < cycle.length; j++) {
        ans[cycle[j]] = black;
      }
    }
    print(ans.join(' '));
  }
}

solve();
printAll();
