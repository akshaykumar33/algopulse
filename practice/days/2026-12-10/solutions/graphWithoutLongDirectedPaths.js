const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

function solve() {
  if (buf.length === 0) return;
  const n = nextInt();
  const m = nextInt();
  const eu = new Int32Array(m);
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * m);
  const nxt = new Int32Array(2 * m);
  let ptr = 0;

  for (let i = 0; i < m; i++) {
    const u = nextInt();
    const v = nextInt();
    eu[i] = u;
    to[ptr] = v;
    nxt[ptr] = head[u];
    head[u] = ptr++;
    to[ptr] = u;
    nxt[ptr] = head[v];
    head[v] = ptr++;
  }

  const color = new Int8Array(n + 1).fill(-1);
  const q = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  color[1] = 0;
  q[qt++] = 1;

  while (qh < qt) {
    const u = q[qh++];
    const nc = color[u] ^ 1;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (color[v] === -1) {
        color[v] = nc;
        q[qt++] = v;
      } else if (color[v] !== nc) {
        process.stdout.write('NO\n');
        return;
      }
    }
  }

  const res = new Array(m);
  for (let i = 0; i < m; i++) {
    res[i] = color[eu[i]] === 0 ? '0' : '1';
  }
  process.stdout.write('YES\n' + res.join('') + '\n');
}

solve();
