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
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    const u = nextInt();
    const v = nextInt();
    adj[u].push(v);
    adj[v].push(u);
  }

  const a = new Int32Array(n);
  const pos = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    a[i] = x;
    pos[x] = i;
  }

  if (a[0] !== 1) {
    console.log('No');
    return;
  }

  const cmp = (x, y) => pos[x] - pos[y];
  for (let u = 1; u <= n; u++) {
    if (adj[u].length > 1) adj[u].sort(cmp);
  }

  const q = new Int32Array(n);
  const vis = new Uint8Array(n + 1);
  let head = 0;
  let tail = 0;
  q[tail++] = 1;
  vis[1] = 1;

  while (head < tail) {
    const u = q[head++];
    const list = adj[u];
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (!vis[v]) {
        vis[v] = 1;
        q[tail++] = v;
      }
    }
  }

  if (tail !== n) {
    console.log('No');
    return;
  }

  for (let i = 0; i < n; i++) {
    if (q[i] !== a[i]) {
      console.log('No');
      return;
    }
  }
  console.log('Yes');
}

solve();
