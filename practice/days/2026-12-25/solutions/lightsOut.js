const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function bfs(start, n, head, to, nxt, dist) {
  dist.fill(-1, 1, n + 1);
  const q = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  dist[start] = 0;
  q[qt++] = start;
  while (qh < qt) {
    const u = q[qh++];
    const du = dist[u] + 1;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (dist[v] === -1) {
        dist[v] = du;
        q[qt++] = v;
      }
    }
  }
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readInt();
    const b = readInt();
    const head = new Int32Array(n + 1).fill(-1);
    const deg = new Int32Array(n + 1);
    const to = new Int32Array((n - 1) * 2);
    const nxt = new Int32Array((n - 1) * 2);
    let ei = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = readInt();
      const v = readInt();
      to[ei] = v;
      nxt[ei] = head[u];
      head[u] = ei++;
      to[ei] = u;
      nxt[ei] = head[v];
      head[v] = ei++;
      deg[u]++;
      deg[v]++;
    }

    const distA = new Int32Array(n + 1);
    const distB = new Int32Array(n + 1);
    bfs(a, n, head, to, nxt, distA);
    bfs(b, n, head, to, nxt, distB);

    let ans = Infinity;
    for (let v = 1; v <= n; v++) {
      if (deg[v] < 3) continue;
      const da = distA[v];
      const db = distB[v];

      const t1 = da + 1 > db ? da + 1 : db;
      const c1 = t1 + 1 + db > t1 + da ? t1 + 1 + db : t1 + da;
      if (c1 < ans) ans = c1;

      const t2 = db + 1 > da ? db + 1 : da;
      const c2 = t2 + 1 + da > t2 + db ? t2 + 1 + da : t2 + db;
      if (c2 < ans) ans = c2;
    }

    print(ans === Infinity ? -1 : ans);
  }
}

solve();
printAll();
