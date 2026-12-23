const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * (n - 1));
    const nxt = new Int32Array(2 * (n - 1));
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
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = nextInt();

    const parent = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let op = 0;
    order[op++] = 1;
    parent[1] = -1;
    for (let i = 0; i < op; i++) {
      const u = order[i];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === parent[u]) continue;
        parent[v] = u;
        order[op++] = v;
      }
    }

    const subGcd = new Int32Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      let g = a[u];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === parent[u]) continue;
        g = gcd(g, subGcd[v]);
      }
      subGcd[u] = g;
    }

    const upGcd = new Int32Array(n + 1);
    const children = [];
    const pref = [];
    const suff = [];
    let ans = 0;

    for (let i = 0; i < n; i++) {
      const u = order[i];
      children.length = 0;
      let curSum = upGcd[u];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === parent[u]) continue;
        children.push(v);
        curSum += subGcd[v];
      }
      if (curSum > ans) ans = curSum;

      const m = children.length;
      if (m === 0) continue;
      const base = gcd(a[u], upGcd[u]);
      pref.length = m;
      suff.length = m;
      pref[0] = subGcd[children[0]];
      for (let j = 1; j < m; j++) pref[j] = gcd(pref[j - 1], subGcd[children[j]]);
      suff[m - 1] = subGcd[children[m - 1]];
      for (let j = m - 2; j >= 0; j--) suff[j] = gcd(suff[j + 1], subGcd[children[j]]);
      for (let j = 0; j < m; j++) {
        let g = base;
        if (j > 0) g = gcd(g, pref[j - 1]);
        if (j + 1 < m) g = gcd(g, suff[j + 1]);
        upGcd[children[j]] = g;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
