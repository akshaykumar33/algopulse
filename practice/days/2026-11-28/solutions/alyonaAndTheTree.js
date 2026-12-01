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
  const a = readIntArray();
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(n);
  const to = new Int32Array(n);
  const w = new Float64Array(n);
  for (let i = 2; i <= n; i++) {
    const [p, c] = readIntArray();
    to[i - 1] = i;
    w[i - 1] = c;
    nxt[i - 1] = head[p];
    head[p] = i - 1;
  }
  const st = [1];
  const dist = new Float64Array(n + 1);
  let kept = 0;
  while (st.length) {
    const v = st.pop();
    kept++;
    for (let e = head[v]; e !== -1; e = nxt[e]) {
      const u = to[e];
      const d = Math.max(dist[v], 0) + w[e];
      if (d > a[u - 1]) continue;
      dist[u] = d;
      st.push(u);
    }
  }
  print(n - kept);
}

solve();
printAll();
