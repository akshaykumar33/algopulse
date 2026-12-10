const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextInt() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    let sign = 1;
    if (raw.charCodeAt(ptr) === 45) {
      sign = -1;
      ptr++;
    }
    let val = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      val = val * 10 + (c - 48);
      ptr++;
    }
    return val * sign;
  }

  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const deg = new Int32Array(n + 1);
    const head = new Int32Array(n + 1);
    head.fill(-1);
    const eu = new Int32Array(n);
    const ev = new Int32Array(n);
    const to = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    let ec = 0;

    for (let i = 0; i < n - 1; i++) {
      const u = nextInt();
      const v = nextInt();
      eu[i] = u;
      ev[i] = v;
      deg[u]++;
      deg[v]++;
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      nxt[ec] = head[v];
      head[v] = ec++;
    }

    let ans = 0;
    for (let i = 0; i < n - 1; i++) {
      const cur = deg[eu[i]] + deg[ev[i]] - 2;
      if (cur > ans) ans = cur;
    }

    const cnt = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) cnt[deg[i]]++;
    const pos = new Int32Array(n + 1);
    let acc = 0;
    for (let d = n; d >= 0; d--) {
      pos[d] = acc;
      acc += cnt[d];
    }
    const order = new Int32Array(n);
    for (let i = 1; i <= n; i++) {
      order[pos[deg[i]]++] = i;
    }

    const mark = new Int32Array(n + 1);
    for (let u = 1; u <= n; u++) {
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        mark[to[e]] = u;
      }
      for (let idx = 0; idx < n; idx++) {
        const v = order[idx];
        if (v === u || mark[v] === u) continue;
        const cur = deg[u] + deg[v] - 1;
        if (cur > ans) ans = cur;
        break;
      }
    }

    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
