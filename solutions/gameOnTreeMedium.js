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
  const [n] = readIntArray();
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    const [u, v] = readIntArray();
    adj[u].push(v);
    adj[v].push(u);
  }
  const root = readInt();
  const parent = new Int32Array(n + 1);
  const order = new Int32Array(n);
  let tail = 0;
  order[tail++] = root;
  parent[root] = -1;
  for (let head = 0; head < tail; head++) {
    const u = order[head];
    const list = adj[u];
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (v === parent[u]) continue;
      parent[v] = u;
      order[tail++] = v;
    }
  }
  const win = new Uint8Array(n + 1);
  for (let i = tail - 1; i >= 0; i--) {
    const u = order[i];
    const list = adj[u];
    let canWin = 0;
    for (let j = 0; j < list.length; j++) {
      const v = list[j];
      if (v === parent[u]) continue;
      if (win[v] === 0) {
        canWin = 1;
        break;
      }
    }
    win[u] = canWin;
  }
  print(win[root] === 1 ? 'Ron' : 'Hermione');
}

solve();
printAll();
