const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let sign = 1;
  if (idx < len && data.charCodeAt(idx) === 45) {
    sign = -1;
    idx++;
  }
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num * sign;
}

let seed = 123456789;
function rand() {
  seed ^= seed << 13;
  seed ^= seed >>> 17;
  seed ^= seed << 5;
  return seed >>> 0;
}

function solve() {
  const T = nextInt();
  const out = [];
  const MAXV = 500010;
  const tKey = new Int32Array(MAXV);
  const tPri = new Uint32Array(MAXV);
  const tLeft = new Int32Array(MAXV);
  const tRight = new Int32Array(MAXV);
  const tId = new Int32Array(MAXV);
  const tType = new Int8Array(MAXV);
  let tSize = 0;
  let root = 0;

  function newNode(key, id, type) {
    const u = ++tSize;
    tKey[u] = key;
    tPri[u] = rand();
    tLeft[u] = 0;
    tRight[u] = 0;
    tId[u] = id;
    tType[u] = type;
    return u;
  }

  function split(u, key, res) {
    if (u === 0) {
      res[0] = 0;
      res[1] = 0;
      return;
    }
    if (tKey[u] < key) {
      split(tRight[u], key, res);
      tRight[u] = res[0];
      res[0] = u;
    } else {
      split(tLeft[u], key, res);
      tLeft[u] = res[1];
      res[1] = u;
    }
  }

  function merge(a, b) {
    if (a === 0) return b;
    if (b === 0) return a;
    if (tPri[a] > tPri[b]) {
      tRight[a] = merge(tRight[a], b);
      return a;
    } else {
      tLeft[b] = merge(a, tLeft[b]);
      return b;
    }
  }

  function insert(key, id, type) {
    const s = [0, 0];
    split(root, key, s);
    root = merge(merge(s[0], newNode(key, id, type)), s[1]);
  }

  function erase(key) {
    const s1 = [0, 0];
    const s2 = [0, 0];
    split(root, key, s1);
    split(s1[1], key + 1, s2);
    root = merge(s1[0], s2[1]);
  }

  function pred(key) {
    let u = root;
    let ans = 0;
    while (u !== 0) {
      if (tKey[u] < key) {
        ans = u;
        u = tRight[u];
      } else {
        u = tLeft[u];
      }
    }
    return ans;
  }

  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const xs = new Int32Array(n + 1);
    const ys = new Int32Array(n + 1);
    const as = new Int32Array(n + 1);
    const evCount = 2 * n;
    const evX = new Int32Array(evCount);
    const evType = new Int8Array(evCount);
    const evId = new Int32Array(evCount);
    const order = new Int32Array(evCount);

    for (let i = 1; i <= n; i++) {
      const x = nextInt();
      const y = nextInt();
      const a = nextInt();
      xs[i] = x;
      ys[i] = y;
      as[i] = a;
      const e1 = 2 * (i - 1);
      evX[e1] = x;
      evType[e1] = 1;
      evId[e1] = i;
      order[e1] = e1;
      const e2 = e1 + 1;
      evX[e2] = x + a;
      evType[e2] = -1;
      evId[e2] = i;
      order[e2] = e2;
    }

    order.sort((a, b) => {
      if (evX[a] !== evX[b]) return evX[a] - evX[b];
      return evType[a] - evType[b];
    });

    tSize = 0;
    root = 0;
    const parent = new Int32Array(n + 1);

    for (let k = 0; k < evCount; k++) {
      const e = order[k];
      const id = evId[e];
      if (evType[e] === -1) {
        erase(ys[id]);
        erase(ys[id] + as[id]);
      } else {
        const p = pred(ys[id]);
        if (p === 0) {
          parent[id] = 0;
        } else if (tType[p] === 1) {
          parent[id] = tId[p];
        } else {
          parent[id] = parent[tId[p]];
        }
        insert(ys[id], id, 1);
        insert(ys[id] + as[id], id, -1);
      }
    }

    const head = new Int32Array(n + 1);
    const next = new Int32Array(n + 1);
    const roots = [];
    for (let i = 1; i <= n; i++) {
      const p = parent[i];
      if (p === 0) {
        roots.push(i);
      } else {
        next[i] = head[p];
        head[p] = i;
      }
    }

    const st = new Int32Array(n + 1);
    const post = new Int32Array(n + 1);
    let sp = 0;
    let pp = 0;
    for (let i = 0; i < roots.length; i++) st[sp++] = roots[i];
    while (sp > 0) {
      const u = st[--sp];
      post[pp++] = u;
      for (let v = head[u]; v !== 0; v = next[v]) {
        st[sp++] = v;
      }
    }

    const g = new Int32Array(n + 1);
    for (let i = pp - 1; i >= 0; i--) {
      const u = post[i];
      let xr = 0;
      for (let v = head[u]; v !== 0; v = next[v]) {
        xr ^= g[v];
      }
      g[u] = xr + 1;
    }

    let total = 0;
    for (let i = 0; i < roots.length; i++) {
      total ^= g[roots[i]];
    }

    if (total === 0) {
      out.push('Fit');
      continue;
    }

    const target = new Int32Array(n + 1);
    let ans = n + 1;
    sp = 0;
    for (let i = 0; i < roots.length; i++) {
      const r = roots[i];
      target[r] = total ^ g[r];
      st[sp++] = r;
    }

    while (sp > 0) {
      const u = st[--sp];
      const tgt = target[u];
      if (tgt === 0) {
        if (u < ans) ans = u;
        continue;
      }
      const su = g[u] - 1;
      const newSu = tgt - 1;
      for (let v = head[u]; v !== 0; v = next[v]) {
        target[v] = g[v] ^ su ^ newSu;
        st[sp++] = v;
      }
    }

    out.push('Fat ' + ans);
  }
  console.log(out.join('\n'));
}

solve();
