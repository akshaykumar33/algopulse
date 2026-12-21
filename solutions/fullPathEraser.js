const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function gcd(a, b) {
  while (b !== 0) {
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
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = Number(input[ptr++]);
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * (n - 1));
    const nxt = new Int32Array(2 * (n - 1));
    let ec = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = Number(input[ptr++]);
      const v = Number(input[ptr++]);
      to[ec] = v; nxt[ec] = head[u]; head[u] = ec++;
      to[ec] = u; nxt[ec] = head[v]; head[v] = ec++;
    }
    const parent = new Int32Array(n + 1);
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
        order[len++] = v;
      }
    }
    const subGcd = new Int32Array(n + 1);
    const sumGcd = new Float64Array(n + 1);
    const bestDiff = new Float64Array(n + 1);
    for (let i = len - 1; i >= 0; i--) {
      const u = order[i];
      const sg = gcd(subGcd[u], a[u]);
      subGcd[u] = sg;
      const p = parent[u];
      if (p !== -1) {
        subGcd[p] = gcd(subGcd[p], sg);
        sumGcd[p] += sg;
        const dpU = sumGcd[u] + bestDiff[u];
        const diff = dpU - sg;
        if (diff > bestDiff[p]) bestDiff[p] = diff;
      }
    }
    out.push(sumGcd[1] + bestDiff[1]);
  }
  console.log(out.join('\n'));
}

solve();
