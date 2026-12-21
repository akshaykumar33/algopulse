const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function gcd(a, b) {
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    const m = Number(input[ptr++]);
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * (n - 1));
    const w = new Int32Array(2 * (n - 1));
    const nxt = new Int32Array(2 * (n - 1));
    let ec = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = Number(input[ptr++]);
      const v = Number(input[ptr++]);
      const l = Number(input[ptr++]);
      to[ec] = v; w[ec] = l; nxt[ec] = head[u]; head[u] = ec++;
      to[ec] = u; w[ec] = l; nxt[ec] = head[v]; head[v] = ec++;
    }
    const cnt = new Int32Array(n + 1);
    for (let i = 0; i < m; i++) {
      cnt[Number(input[ptr++])] = 1;
    }
    const parent = new Int32Array(n + 1);
    const pw = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let len = 0;
    order[len++] = 1;
    parent[1] = -1;
    for (let i = 0; i < len; i++) {
      const u = order[i];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === parent[u]) continue;
        parent[v] = u;
        pw[v] = w[e];
        order[len++] = v;
      }
    }
    const mb = BigInt(m);
    let num = 0n;
    for (let i = len - 1; i >= 1; i--) {
      const u = order[i];
      const cu = BigInt(cnt[u]);
      num += BigInt(pw[u]) * cu * (mb - cu);
      cnt[parent[u]] += cnt[u];
    }
    num *= 2n;
    const den = mb * mb;
    const g = gcd(num, den);
    out.push((num / g).toString() + ' ' + (den / g).toString());
  }
  console.log(out.join('\n'));
}

solve();
