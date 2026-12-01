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
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(2 * n);
  const to = new Int32Array(2 * n);
  const deg = new Int32Array(n + 1);
  let ec = 0;
  for (let i = 0; i < n - 1; i++) {
    const [x, y] = readIntArray();
    to[ec] = y; nxt[ec] = head[x]; head[x] = ec++;
    to[ec] = x; nxt[ec] = head[y]; head[y] = ec++;
    deg[x]++;
    deg[y]++;
  }
  let k = 0;
  for (let i = 1; i <= n; i++) k = Math.max(k, deg[i] + 1);
  const col = new Int32Array(n + 1);
  const par = new Int32Array(n + 1);
  col[1] = 1;
  const q = new Int32Array(n);
  let qh = 0, qt = 0;
  q[qt++] = 1;
  while (qh < qt) {
    const v = q[qh++];
    const pc = col[par[v]];
    let c = 1;
    for (let e = head[v]; e !== -1; e = nxt[e]) {
      const u = to[e];
      if (u === par[v]) continue;
      while (c === col[v] || c === pc) c++;
      col[u] = c++;
      par[u] = v;
      q[qt++] = u;
    }
  }
  print(k);
  print(Array.from(col.subarray(1)).join(' '));
}

solve();
printAll();
