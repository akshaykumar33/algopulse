const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readLine = () => data[idx++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const par = new Int32Array(n + 1);
    for (let i = 2; i <= n; i++) par[i] = readInt();
    const x = readLine();
    const need = new Uint8Array(n + 1);
    for (let i = 1; i <= n; i++) {
      if (x.charCodeAt(i - 1) === 49) need[i] = 1;
    }
    need[1] = 1;
    need[n] = 1;

    const onPath = new Uint8Array(n + 1);
    const path = [];
    for (let u = n; u >= 1; u = par[u]) {
      onPath[u] = 1;
      path.push(u);
      if (u === 1) break;
    }
    path.reverse();

    let totalEdges = 0;
    for (let u = n; u >= 2; u--) {
      if (onPath[u]) {
        totalEdges++;
      } else if (need[u]) {
        totalEdges++;
        need[par[u]] = 1;
      }
    }

    let maxGap = 0;
    let last = 0;
    for (let i = 1; i < path.length; i++) {
      if (need[path[i]]) {
        const gap = i - last;
        if (gap > maxGap) maxGap = gap;
        last = i;
      }
    }
    print(2 * (totalEdges - maxGap));
  }
}

solve();
printAll();
