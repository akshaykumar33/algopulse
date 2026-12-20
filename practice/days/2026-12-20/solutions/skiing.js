const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = Number(tokens[idx++]);
    const m = Number(tokens[idx++]);
    const total = n * m;
    const h = new Int32Array(total);
    const packed = new Float64Array(total);
    for (let i = 0; i < total; i++) {
      const v = Number(tokens[idx++]);
      h[i] = v;
      packed[i] = v * 1048576 + i;
    }
    packed.sort();
    const vis = new Uint8Array(total);
    const q = new Int32Array(total);
    let ans = 0;
    for (let p = total - 1; p >= 0; p--) {
      const start = packed[p] % 1048576;
      if (vis[start]) continue;
      ans++;
      vis[start] = 1;
      let head = 0;
      let tail = 0;
      q[tail++] = start;
      while (head < tail) {
        const u = q[head++];
        const r = (u / m) | 0;
        const c = u - r * m;
        const hu = h[u];
        if (r > 0) {
          const v = u - m;
          if (!vis[v] && h[v] <= hu) {
            vis[v] = 1;
            q[tail++] = v;
          }
        }
        if (r + 1 < n) {
          const v = u + m;
          if (!vis[v] && h[v] <= hu) {
            vis[v] = 1;
            q[tail++] = v;
          }
        }
        if (c > 0) {
          const v = u - 1;
          if (!vis[v] && h[v] <= hu) {
            vis[v] = 1;
            q[tail++] = v;
          }
        }
        if (c + 1 < m) {
          const v = u + 1;
          if (!vis[v] && h[v] <= hu) {
            vis[v] = 1;
            q[tail++] = v;
          }
        }
      }
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
