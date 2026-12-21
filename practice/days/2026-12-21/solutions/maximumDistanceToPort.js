const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

function solve() {
  const n = nextInt();
  const m = nextInt();
  const k = nextInt();
  const a = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) a[i] = nextInt();

  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(m * 2);
  const nxt = new Int32Array(m * 2);
  let ec = 0;
  for (let i = 0; i < m; i++) {
    const u = nextInt();
    const v = nextInt();
    to[ec] = v;
    nxt[ec] = head[u];
    head[u] = ec++;
    to[ec] = u;
    nxt[ec] = head[v];
    head[v] = ec++;
  }

  const dist = new Int32Array(n + 1).fill(-1);
  const q = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  dist[1] = 0;
  q[qt++] = 1;

  while (qh < qt) {
    const u = q[qh++];
    const nd = dist[u] + 1;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (dist[v] === -1) {
        dist[v] = nd;
        q[qt++] = v;
      }
    }
  }

  const ans = new Int32Array(k);
  for (let i = 1; i <= n; i++) {
    const p = a[i] - 1;
    if (dist[i] > ans[p]) ans[p] = dist[i];
  }

  process.stdout.write(ans.join(' ') + '\n');
}

solve();
