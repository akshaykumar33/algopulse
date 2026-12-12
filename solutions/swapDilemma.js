const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  const pos = new Int32Array(200005);
  pos.fill(-1);
  const a = new Int32Array(100005);
  const p = new Int32Array(100005);
  const vis = new Uint8Array(100005);

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    for (let i = 0; i < n; i++) {
      const x = readInt();
      a[i] = x;
      pos[x] = i;
    }

    let ok = true;
    for (let i = 0; i < n; i++) {
      const y = readInt();
      const idx = pos[y];
      if (idx === -1) ok = false;
      p[i] = idx;
    }

    for (let i = 0; i < n; i++) pos[a[i]] = -1;

    if (!ok) {
      print('NO');
      continue;
    }

    vis.fill(0, 0, n);
    let cycles = 0;
    for (let i = 0; i < n; i++) {
      if (vis[i]) continue;
      cycles++;
      let cur = i;
      while (!vis[cur]) {
        vis[cur] = 1;
        cur = p[cur];
      }
    }

    print(((n - cycles) & 1) === 0 ? 'YES' : 'NO');
  }
}

solve();
printAll();
