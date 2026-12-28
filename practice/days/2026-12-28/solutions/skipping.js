const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const INF = 1e18;
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    const b = readIntArray();
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      pref[i + 1] = pref[i] + a[i];
    }
    const dist = new Float64Array(n);
    dist.fill(INF);
    dist[0] = 0;

    let cap = 2 * n + 16;
    let hNode = new Int32Array(cap);
    let hDist = new Float64Array(cap);
    let sz = 0;

    const push = (node, d) => {
      if (sz === cap) {
        cap *= 2;
        const nNode = new Int32Array(cap);
        const nDist = new Float64Array(cap);
        nNode.set(hNode);
        nDist.set(hDist);
        hNode = nNode;
        hDist = nDist;
      }
      let i = sz++;
      hNode[i] = node;
      hDist[i] = d;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (hDist[p] <= hDist[i]) break;
        const tn = hNode[p];
        const td = hDist[p];
        hNode[p] = hNode[i];
        hDist[p] = hDist[i];
        hNode[i] = tn;
        hDist[i] = td;
        i = p;
      }
    };

    const pop = () => {
      const node = hNode[0];
      const d = hDist[0];
      sz--;
      if (sz > 0) {
        hNode[0] = hNode[sz];
        hDist[0] = hDist[sz];
        let i = 0;
        while (true) {
          let s = i;
          const l = (i << 1) + 1;
          const r = l + 1;
          if (l < sz && hDist[l] < hDist[s]) s = l;
          if (r < sz && hDist[r] < hDist[s]) s = r;
          if (s === i) break;
          const tn = hNode[s];
          const td = hDist[s];
          hNode[s] = hNode[i];
          hDist[s] = hDist[i];
          hNode[i] = tn;
          hDist[i] = td;
          i = s;
        }
      }
      return [node, d];
    };

    push(0, 0);
    while (sz > 0) {
      const top = pop();
      const u = top[0];
      const d = top[1];
      if (d !== dist[u]) continue;
      if (u > 0 && d < dist[u - 1]) {
        dist[u - 1] = d;
        push(u - 1, d);
      }
      const v = b[u] - 1;
      const nd = d + a[u];
      if (nd < dist[v]) {
        dist[v] = nd;
        push(v, nd);
      }
    }

    let ans = 0;
    for (let i = 0; i < n; i++) {
      if (dist[i] < INF) {
        const val = pref[i + 1] - dist[i];
        if (val > ans) ans = val;
      }
    }
    print(ans);
  }
}

solve();
printAll();
