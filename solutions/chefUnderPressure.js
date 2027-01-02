const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  return val;
}

const out = [];

function solve() {
  const n = nextInt();
  const k = nextInt();
  const b = nextInt();

  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * n);
  const nxt = new Int32Array(2 * n);
  let ec = 0;

  for (let i = 0; i < n - 1; i++) {
    const x = nextInt();
    const y = nextInt();
    to[ec] = y; nxt[ec] = head[x]; head[x] = ec++;
    to[ec] = x; nxt[ec] = head[y]; head[y] = ec++;
  }

  const prod = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) prod[i] = nextInt();

  const parent = new Int32Array(n + 1);
  const order = new Int32Array(n);
  let sz = 0;
  order[sz++] = b;
  parent[b] = 0;
  for (let i = 0; i < sz; i++) {
    const u = order[i];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v === parent[u]) continue;
      parent[v] = u;
      order[sz++] = v;
    }
  }

  const stride = k + 1;
  const INF = n + 1;
  const subMin = new Int16Array((n + 1) * stride);
  subMin.fill(INF);

  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    const baseU = u * stride;
    const pu = prod[u];
    if (u < subMin[baseU + pu]) subMin[baseU + pu] = u;
    const p = parent[u];
    if (p !== 0) {
      const baseP = p * stride;
      for (let c = 1; c <= k; c++) {
        if (subMin[baseU + c] < subMin[baseP + c]) {
          subMin[baseP + c] = subMin[baseU + c];
        }
      }
    }
  }

  const ans = new Int16Array((n + 1) * stride);
  ans.fill(-1);

  for (let i = 0; i < n; i++) {
    const u = order[i];
    const baseU = u * stride;
    const p = parent[u];
    const baseP = p * stride;
    for (let c = 1; c <= k; c++) {
      const v = subMin[baseU + c];
      if (v < INF) ans[baseU + c] = v;
      else if (p !== 0) ans[baseU + c] = ans[baseP + c];
    }
  }

  const q = nextInt();
  for (let i = 0; i < q; i++) {
    const a = nextInt();
    const p = nextInt();
    out.push(ans[a * stride + p]);
  }
}

solve();
console.log(out.join('\n'));
