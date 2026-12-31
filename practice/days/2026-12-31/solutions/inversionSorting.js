const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let val = 0;
  while (pos < len && buf[pos] > 32) {
    val = val * 10 + (buf[pos++] - 48);
  }
  return val;
}

const INF = 1e9;
const T = nextInt();
const out = [];

for (let t = 0; t < T; t++) {
  const m = nextInt();
  const k = nextInt();
  const n = nextInt();
  const parent = new Int32Array(m + 1);
  for (let i = 1; i <= m; i++) parent[i] = i;
  function find(x) {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }
  for (let i = 0; i < k; i++) {
    const u = nextInt();
    const v = nextInt();
    const ru = find(u);
    const rv = find(v);
    if (ru !== rv) parent[ru] = rv;
  }
  const compMembers = Array.from({ length: m + 1 }, () => []);
  const compOf = new Int32Array(m + 1);
  for (let i = 1; i <= m; i++) {
    const r = find(i);
    compOf[i] = r;
    compMembers[r].push(i);
  }
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();

  const dp = new Int32Array(m + 1);
  const ndp = new Int32Array(m + 1);
  dp.fill(0);

  for (let i = 0; i < n; i++) {
    const val = a[i];
    const mem = compMembers[compOf[val]];
    ndp.fill(INF);
    for (let j = 0; j < mem.length; j++) {
      const c = mem[j];
      const cost = dp[c] + (c === val ? 0 : 1);
      if (cost < ndp[c]) ndp[c] = cost;
    }
    let best = INF;
    for (let c = 1; c <= m; c++) {
      if (ndp[c] < best) best = ndp[c];
      dp[c] = best;
    }
  }

  const ans = dp[m];
  out.push(ans >= INF ? -1 : ans);
}

console.log(out.join('\n'));
