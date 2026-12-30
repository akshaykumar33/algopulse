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
  for (let t = 0; t < T; t++) {
    const [n, m] = readIntArray();
    const a = readIntArray();

    let mx = 0;
    for (let i = 0; i < n; i++) {
      if (a[i] > mx) mx = a[i];
    }

    const head = new Int32Array(n).fill(-1);
    const to = new Int32Array(m << 1);
    const nxt = new Int32Array(m << 1);
    let ec = 0;
    for (let i = 0; i < m; i++) {
      const [u1, v1] = readIntArray();
      const u = u1 - 1;
      const v = v1 - 1;
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      nxt[ec] = head[v];
      head[v] = ec++;
    }

    const dist = new Int32Array(n).fill(2147483647);
    const hDist = [];
    const hNode = [];

    const push = (d, u) => {
      hDist.push(d);
      hNode.push(u);
      let i = hDist.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (hDist[p] <= hDist[i]) break;
        const td = hDist[p]; hDist[p] = hDist[i]; hDist[i] = td;
        const tu = hNode[p]; hNode[p] = hNode[i]; hNode[i] = tu;
        i = p;
      }
    };

    const pop = () => {
      const d = hDist[0];
      const u = hNode[0];
      const ld = hDist.pop();
      const lu = hNode.pop();
      if (hDist.length > 0) {
        hDist[0] = ld;
        hNode[0] = lu;
        let i = 0;
        const len = hDist.length;
        while (true) {
          const l = (i << 1) + 1;
          const r = l + 1;
          let s = i;
          if (l < len && hDist[l] < hDist[s]) s = l;
          if (r < len && hDist[r] < hDist[s]) s = r;
          if (s === i) break;
          const td = hDist[i]; hDist[i] = hDist[s]; hDist[s] = td;
          const tu = hNode[i]; hNode[i] = hNode[s]; hNode[s] = tu;
          i = s;
        }
      }
      return [d, u];
    };

    for (let i = 0; i < n; i++) {
      if (a[i] === mx) {
        dist[i] = 0;
        push(0, i);
      }
    }

    while (hDist.length > 0) {
      const [d, u] = pop();
      if (d !== dist[u]) continue;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        const req = mx - a[v];
        const nd = d + 1 > req ? d + 1 : req;
        if (nd < dist[v]) {
          dist[v] = nd;
          push(nd, v);
        }
      }
    }

    let ans = 0;
    for (let i = 0; i < n; i++) {
      if (dist[i] > ans) ans = dist[i];
    }
    print(ans);
  }
}

solve();
printAll();
