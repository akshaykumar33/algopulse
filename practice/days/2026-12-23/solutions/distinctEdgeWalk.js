'use strict';

const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

class MinHeap {
  constructor(cap) {
    this.nodes = new Int32Array(cap);
    this.dists = new Float64Array(cap);
    this.size = 0;
  }
  push(node, dist) {
    if (this.size >= this.nodes.length) {
      const nc = this.nodes.length * 2;
      const nn = new Int32Array(nc);
      const nd = new Float64Array(nc);
      nn.set(this.nodes);
      nd.set(this.dists);
      this.nodes = nn;
      this.dists = nd;
    }
    let i = this.size++;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.dists[p] <= dist) break;
      this.nodes[i] = this.nodes[p];
      this.dists[i] = this.dists[p];
      i = p;
    }
    this.nodes[i] = node;
    this.dists[i] = dist;
  }
  popNode() {
    const res = this.nodes[0];
    this.size--;
    const n = this.nodes[this.size];
    const d = this.dists[this.size];
    if (this.size > 0) {
      let i = 0;
      const half = this.size >> 1;
      while (i < half) {
        let child = (i << 1) + 1;
        let cd = this.dists[child];
        const right = child + 1;
        if (right < this.size && this.dists[right] < cd) {
          child = right;
          cd = this.dists[right];
        }
        if (d <= cd) break;
        this.nodes[i] = this.nodes[child];
        this.dists[i] = cd;
        i = child;
      }
      this.nodes[i] = n;
      this.dists[i] = d;
    }
    return res;
  }
}

function dijkstra(start, n, head, to, next, wt) {
  const INF = 1e18;
  const dist = new Float64Array(n + 1);
  dist.fill(INF);
  dist[start] = 0;
  const heap = new MinHeap(n + 16);
  heap.push(start, 0);
  while (heap.size > 0) {
    const d = heap.dists[0];
    const u = heap.popNode();
    if (d !== dist[u]) continue;
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      const nd = d + wt[e];
      if (nd < dist[v]) {
        dist[v] = nd;
        heap.push(v, nd);
      }
    }
  }
  return dist;
}

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const s = nextInt();
    const dest = nextInt();
    const v = nextInt();

    const head = new Int32Array(n + 1);
    head.fill(-1);
    const to = new Int32Array(m * 2);
    const next = new Int32Array(m * 2);
    const wt = new Float64Array(m * 2);
    let idx = 0;

    for (let i = 0; i < m; i++) {
      const a = nextInt();
      const b = nextInt();
      const c = nextInt();
      to[idx] = b;
      wt[idx] = c;
      next[idx] = head[a];
      head[a] = idx++;

      to[idx] = a;
      wt[idx] = c;
      next[idx] = head[b];
      head[b] = idx++;
    }

    const ds = dijkstra(s, n, head, to, next, wt);
    const dt = dijkstra(dest, n, head, to, next, wt);
    const dv = dijkstra(v, n, head, to, next, wt);

    let ans = 1e18;
    for (let i = 1; i <= n; i++) {
      const cur = ds[i] + dt[i] + dv[i];
      if (cur < ans) ans = cur;
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
