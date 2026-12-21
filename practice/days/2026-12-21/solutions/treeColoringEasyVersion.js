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

    const q = new Int32Array(n);
    const dist = new Int32Array(n + 1).fill(-1);
    const cnt = new Int32Array(n + 1);
    let qh = 0;
    let qt = 0;
    q[qt++] = 1;
    dist[1] = 0;
    cnt[0] = 1;
    let ans = 1;

    while (qh < qt) {
      const u = q[qh++];
      let ch = 0;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (dist[v] === -1) {
          dist[v] = dist[u] + 1;
          cnt[dist[v]]++;
          if (cnt[dist[v]] > ans) ans = cnt[dist[v]];
          q[qt++] = v;
          ch++;
        }
      }
      if (ch + 1 > ans) ans = ch + 1;
    }

    out.push(ans);
  }
}

solve();
process.stdout.write(out.join('\n') + '\n');
