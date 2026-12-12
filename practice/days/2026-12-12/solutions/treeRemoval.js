const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    let root = 1;
    let minVal = 2e9;
    for (let i = 1; i <= n; i++) {
      const v = nextInt();
      if (v < minVal) {
        minVal = v;
        root = i;
      }
    }
    const head = new Int32Array(n + 1);
    head.fill(-1);
    const to = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    let ec = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = nextInt();
      const v = nextInt();
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      nxt[ec] = head[v];
      head[v] = ec++;
    }
    const q = new Int32Array(n);
    const vis = new Uint8Array(n + 1);
    let h = 0;
    let tail = 0;
    q[tail++] = root;
    vis[root] = 1;
    while (h < tail) {
      const u = q[h++];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (!vis[v]) {
          vis[v] = 1;
          q[tail++] = v;
        }
      }
    }
    print(n - 1);
    if (n > 1) {
      const ans = new Int32Array(n - 1);
      for (let i = 0; i < n - 1; i++) ans[i] = q[n - 1 - i];
      print(ans.join(' '));
    }
  }
}

solve();
printAll();
