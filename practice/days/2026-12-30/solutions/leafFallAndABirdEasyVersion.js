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
    const a = readIntArray();
    const head = new Int32Array(n).fill(-1);
    const to = new Int32Array((n - 1) << 1);
    const nxt = new Int32Array((n - 1) << 1);
    const deg = new Int32Array(n);
    const rem = new Uint8Array(n);

    let edge = 0;
    for (let i = 0; i < n - 1; i++) {
      const [u1, v1] = readIntArray();
      const u = u1 - 1;
      const v = v1 - 1;
      to[edge] = v;
      nxt[edge] = head[u];
      head[u] = edge++;
      to[edge] = u;
      nxt[edge] = head[v];
      head[v] = edge++;
      deg[u]++;
      deg[v]++;
    }

    const queue = new Int32Array(n);
    let qh = 0;
    let qt = 0;

    for (let i = 0; i < n; i++) {
      if (deg[i] === 1) {
        queue[qt++] = i;
      }
    }

    let alive = n;
    while (qh < qt) {
      const v = queue[qh++];
      if (rem[v] || deg[v] !== 1) continue;
      let u = -1;
      for (let e = head[v]; e !== -1; e = nxt[e]) {
        const w = to[e];
        if (!rem[w]) {
          u = w;
          break;
        }
      }
      if (u === -1) continue;
      if (a[v] < a[u]) {
        rem[v] = 1;
        alive--;
        deg[v] = 0;
        deg[u]--;
        if (deg[u] === 1) {
          queue[qt++] = u;
        }
      }
    }

    print(alive);
  }
}

solve();
printAll();
