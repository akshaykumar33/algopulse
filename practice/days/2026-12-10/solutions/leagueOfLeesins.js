const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextInt() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    let val = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      val = val * 10 + (c - 48);
      ptr++;
    }
    return val;
  }

  const n = nextInt();
  const m = n - 2;
  const ta = new Int32Array(m);
  const tb = new Int32Array(m);
  const tc = new Int32Array(m);
  const freq = new Int32Array(n + 1);
  const adj = Array.from({ length: n + 1 }, () => []);

  for (let i = 0; i < m; i++) {
    const a = nextInt();
    const b = nextInt();
    const c = nextInt();
    ta[i] = a;
    tb[i] = b;
    tc[i] = c;
    freq[a]++;
    freq[b]++;
    freq[c]++;
    adj[a].push(i);
    adj[b].push(i);
    adj[c].push(i);
  }

  let p1 = 1;
  while (freq[p1] !== 1) p1++;
  const t0 = adj[p1][0];
  const p = new Int32Array(n);
  const cand = [ta[t0], tb[t0], tc[t0]];
  for (let i = 0; i < 3; i++) {
    const x = cand[i];
    if (freq[x] === 1) p[0] = x;
    else if (freq[x] === 2) p[1] = x;
    else p[2] = x;
  }

  const used = new Uint8Array(m);
  const vis = new Uint8Array(n + 1);
  used[t0] = 1;
  vis[p[0]] = 1;
  vis[p[1]] = 1;
  vis[p[2]] = 1;

  for (let i = 3; i < n; i++) {
    const list = adj[p[i - 2]];
    let ti = -1;
    for (let k = 0; k < list.length; k++) {
      if (!used[list[k]]) {
        ti = list[k];
        break;
      }
    }
    used[ti] = 1;
    let nx = ta[ti];
    if (vis[nx]) nx = tb[ti];
    if (vis[nx]) nx = tc[ti];
    p[i] = nx;
    vis[nx] = 1;
  }

  console.log(p.join(' '));
}

solve();
