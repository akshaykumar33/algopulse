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

const out = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array((n - 1) * 2);
    const nxt = new Int32Array((n - 1) * 2);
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

    const par = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let ot = 0;
    order[ot++] = 1;
    par[1] = -1;
    for (let i = 0; i < n; i++) {
      const u = order[i];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v !== par[u]) {
          par[v] = u;
          order[ot++] = v;
        }
      }
    }

    const sz = new Int32Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      let s = 1;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v !== par[u]) s += sz[v];
      }
      sz[u] = s;
    }

    let ans = n;
    for (let u = 1; u <= n; u++) {
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === par[u]) {
          if (sz[u] >= k) ans += n - sz[u];
        } else {
          if (n - sz[v] >= k) ans += sz[v];
        }
      }
    }

    out.push(ans);
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
