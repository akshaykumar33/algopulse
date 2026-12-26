const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const dataLen = data.length;

function readInt() {
  while (pos < dataLen && data.charCodeAt(pos) <= 32) pos++;
  let num = 0;
  while (pos < dataLen) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    pos++;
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

class MinHeap {
  constructor() {
    this.d = [];
    this.v = [];
  }
  push(dist, node) {
    const d = this.d;
    const v = this.v;
    let i = d.length;
    d.push(dist);
    v.push(node);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (d[p] <= d[i]) break;
      const td = d[p]; d[p] = d[i]; d[i] = td;
      const tv = v[p]; v[p] = v[i]; v[i] = tv;
      i = p;
    }
  }
  pop() {
    const d = this.d;
    const v = this.v;
    const topD = d[0];
    const topV = v[0];
    const lastD = d.pop();
    const lastV = v.pop();
    if (d.length > 0) {
      d[0] = lastD;
      v[0] = lastV;
      let i = 0;
      const n = d.length;
      while (true) {
        let s = i;
        const l = (i << 1) + 1;
        const r = l + 1;
        if (l < n && d[l] < d[s]) s = l;
        if (r < n && d[r] < d[s]) s = r;
        if (s === i) break;
        const td = d[i]; d[i] = d[s]; d[s] = td;
        const tv = v[i]; v[i] = v[s]; v[s] = tv;
        i = s;
      }
    }
    return [topD, topV];
  }
  get size() {
    return this.d.length;
  }
}

function solve() {
  const T = readInt();
  const out = [];

  for (let t = 0; t < T; t++) {
    const n = readInt();
    const raw = [];
    let m = Infinity;
    let g = 0;
    for (let i = 0; i < n; i++) {
      const x = readInt();
      raw.push(x);
      if (x < m) m = x;
      g = gcd(g, x);
    }

    const q = readInt();
    const a = readInt();
    const b = readInt();
    const c = readInt();

    if (m === 1) {
      out.push('-1');
      out.push('0 ' + q);
      continue;
    }

    const seen = new Set();
    const edges = [];
    for (let i = 0; i < n; i++) {
      const x = raw[i];
      if (x % m !== 0 && !seen.has(x)) {
        seen.add(x);
        edges.push(x);
      }
    }

    const dist = new Float64Array(m);
    dist.fill(1e18);
    dist[0] = 0;

    const pq = new MinHeap();
    pq.push(0, 0);
    const eLen = edges.length;

    while (pq.size > 0) {
      const [d, u] = pq.pop();
      if (d !== dist[u]) continue;
      for (let i = 0; i < eLen; i++) {
        const w = edges[i];
        const v = (u + w) % m;
        const nd = d + w;
        if (nd < dist[v]) {
          dist[v] = nd;
          pq.push(nd, v);
        }
      }
    }

    let maxUn = -1;
    if (g === 1) {
      let mx = 0;
      for (let i = 0; i < m; i++) {
        if (dist[i] > mx) mx = dist[i];
      }
      maxUn = mx - m;
      if (maxUn <= 0) maxUn = -1;
    }

    const aMod = a % c;
    let cur = b % c;
    let bad = 0;
    let good = 0;

    for (let i = 1; i <= q; i++) {
      cur += aMod;
      if (cur >= c) cur -= c;
      if (cur >= dist[cur % m]) {
        good++;
      } else {
        bad++;
      }
    }

    out.push(String(maxUn));
    out.push(bad + ' ' + good);
  }

  console.log(out.join('\n'));
}

solve();
