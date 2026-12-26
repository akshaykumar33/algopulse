const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

class MinHeap {
  constructor() {
    this.d = [];
    this.u = [];
  }
  push(dist, node) {
    let i = this.d.length;
    this.d.push(dist);
    this.u.push(node);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.d[p] <= this.d[i]) break;
      const td = this.d[p]; this.d[p] = this.d[i]; this.d[i] = td;
      const tu = this.u[p]; this.u[p] = this.u[i]; this.u[i] = tu;
      i = p;
    }
  }
  pop() {
    const rd = this.d[0];
    const ru = this.u[0];
    const ld = this.d.pop();
    const lu = this.u.pop();
    const n = this.d.length;
    if (n > 0) {
      this.d[0] = ld;
      this.u[0] = lu;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1;
        const r = l + 1;
        if (l < n && this.d[l] < this.d[s]) s = l;
        if (r < n && this.d[r] < this.d[s]) s = r;
        if (s === i) break;
        const td = this.d[s]; this.d[s] = this.d[i]; this.d[i] = td;
        const tu = this.u[s]; this.u[s] = this.u[i]; this.u[i] = tu;
        i = s;
      }
    }
    return [rd, ru];
  }
  get size() {
    return this.d.length;
  }
}

const out = [];
const print = (v) => out.push(v);

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const x = nextInt();
    const m = nextInt();
    const s = nextInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * m);
    const wt = new Int32Array(2 * m);
    const nxt = new Int32Array(2 * m);
    let ec = 0;
    for (let i = 0; i < m; i++) {
      const a = nextInt();
      const b = nextInt();
      const c = nextInt();
      to[ec] = b; wt[ec] = c; nxt[ec] = head[a]; head[a] = ec++;
      to[ec] = a; wt[ec] = c; nxt[ec] = head[b]; head[b] = ec++;
    }
    const dist = new Float64Array(n + 1);
    dist.fill(1e18);
    dist[s] = 0;
    const pq = new MinHeap();
    pq.push(0, s);
    let cliqueDone = false;
    while (pq.size > 0) {
      const [d, u] = pq.pop();
      if (d !== dist[u]) continue;
      if (!cliqueDone && u <= k) {
        cliqueDone = true;
        const nd = d + x;
        for (let v = 1; v <= k; v++) {
          if (nd < dist[v]) {
            dist[v] = nd;
            pq.push(nd, v);
          }
        }
      }
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        const nd = d + wt[e];
        if (nd < dist[v]) {
          dist[v] = nd;
          pq.push(nd, v);
        }
      }
    }
    const row = new Array(n);
    for (let i = 1; i <= n; i++) row[i - 1] = dist[i];
    print(row.join(' '));
  }
}

solve();
console.log(out.join('\n'));
