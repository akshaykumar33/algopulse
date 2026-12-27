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
    const adj = new Array(n + 1);
    for (let i = 1; i <= n; i++) adj[i] = [];
    for (let i = 0; i < n - 1; i++) {
      const [u, v] = readIntArray();
      adj[u].push(v);
      adj[v].push(u);
    }
    let mid = -1;
    for (let i = 1; i <= n; i++) {
      if (adj[i].length === 2) {
        mid = i;
        break;
      }
    }
    if (mid === -1) {
      print('NO');
      continue;
    }
    print('YES');
    const a = adj[mid][0];
    const b = adj[mid][1];
    print(`${a} ${mid}`);
    print(`${mid} ${b}`);

    const stackU = [a, b];
    const stackP = [mid, mid];
    const stackT = [0, 1];
    while (stackU.length > 0) {
      const u = stackU.pop();
      const p = stackP.pop();
      const type = stackT.pop();
      const nb = adj[u];
      for (let i = 0; i < nb.length; i++) {
        const v = nb[i];
        if (v === p) continue;
        if (type === 0) print(`${u} ${v}`);
        else print(`${v} ${u}`);
        stackU.push(v);
        stackP.push(u);
        stackT.push(type ^ 1);
      }
    }
  }
}

solve();
printAll();
