const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readInt = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    if (ptr >= len) return 0;
    let res = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };
  const readStr = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    const start = ptr;
    while (ptr < len && raw.charCodeAt(ptr) > 32) ptr++;
    return raw.slice(start, ptr);
  };

  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return;

  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const s = readStr();

    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * m);
    const next = new Int32Array(2 * m);
    const eu = new Int32Array(m);
    const ev = new Int32Array(m);
    let ec = 0;
    for (let i = 0; i < m; i++) {
      const u = readInt();
      const v = readInt();
      eu[i] = u;
      ev[i] = v;
      to[ec] = v;
      next[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      next[ec] = head[v];
      head[v] = ec++;
    }

    const dist = new Int32Array(n + 1).fill(-1);
    const src = new Int32Array(n + 1);
    const q = new Int32Array(n + 1);
    let qh = 0;
    let qt = 0;
    let comps = 0;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 49) {
        const u = i + 1;
        dist[u] = 0;
        src[u] = u;
        q[qt++] = u;
        comps++;
      }
    }

    if (comps <= 1) {
      out.push(0);
      continue;
    }

    while (qh < qt) {
      const u = q[qh++];
      const d = dist[u] + 1;
      const r = src[u];
      for (let e = head[u]; e !== -1; e = next[e]) {
        const v = to[e];
        if (dist[v] === -1) {
          dist[v] = d;
          src[v] = r;
          q[qt++] = v;
        }
      }
    }

    const maxW = 2 * n + 2;
    const headW = new Int32Array(maxW).fill(-1);
    const nextE = new Int32Array(m).fill(-1);
    for (let i = 0; i < m; i++) {
      const su = src[eu[i]];
      const sv = src[ev[i]];
      if (su !== sv) {
        const w = dist[eu[i]] + 1 + dist[ev[i]];
        nextE[i] = headW[w];
        headW[w] = i;
      }
    }

    const dsu = new Int32Array(n + 1);
    const sz = new Int32Array(n + 1).fill(1);
    for (let i = 1; i <= n; i++) dsu[i] = i;
    const find = (x) => {
      while (dsu[x] !== x) {
        dsu[x] = dsu[dsu[x]];
        x = dsu[x];
      }
      return x;
    };

    let ans = 0;
    for (let w = 1; w < maxW && comps > 1; w++) {
      for (let e = headW[w]; e !== -1; e = nextE[e]) {
        const ru = find(src[eu[e]]);
        const rv = find(src[ev[e]]);
        if (ru !== rv) {
          ans += w;
          comps--;
          if (sz[ru] < sz[rv]) {
            dsu[ru] = rv;
            sz[rv] += sz[ru];
          } else {
            dsu[rv] = ru;
            sz[ru] += sz[rv];
          }
          if (comps === 1) break;
        }
      }
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
