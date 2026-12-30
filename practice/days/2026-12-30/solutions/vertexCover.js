const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const pairs = n >> 1;
    const isOdd = (n & 1) === 1;
    const vars = pairs << 1;
    const head = new Int32Array(vars).fill(-1);
    const to = new Int32Array(m * 2 + 5);
    const nxt = new Int32Array(m * 2 + 5);
    let ec = 0;
    const addEdge = (u, v) => {
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
    };
    for (let i = 0; i < m; i++) {
      const u = nextInt();
      const v = nextInt();
      if (isOdd && (u === n || v === n)) continue;
      const lu = u - 1;
      const lv = v - 1;
      addEdge(lu ^ 1, lv);
      addEdge(lv ^ 1, lu);
    }
    const disc = new Int32Array(vars).fill(-1);
    const low = new Int32Array(vars);
    const inSt = new Uint8Array(vars);
    const comp = new Int32Array(vars);
    const sccSt = new Int32Array(vars);
    let sccTop = 0;
    let timer = 0;
    let cc = 0;
    const dfn = new Int32Array(vars);
    const dfe = new Int32Array(vars);
    for (let start = 0; start < vars; start++) {
      if (disc[start] !== -1) continue;
      let dtop = 0;
      dfn[dtop] = start;
      dfe[dtop] = head[start];
      disc[start] = low[start] = timer++;
      sccSt[sccTop++] = start;
      inSt[start] = 1;
      dtop++;
      while (dtop > 0) {
        const u = dfn[dtop - 1];
        const e = dfe[dtop - 1];
        if (e === -1) {
          if (low[u] === disc[u]) {
            while (true) {
              const x = sccSt[--sccTop];
              inSt[x] = 0;
              comp[x] = cc;
              if (x === u) break;
            }
            cc++;
          }
          dtop--;
          if (dtop > 0) {
            const p = dfn[dtop - 1];
            if (low[u] < low[p]) low[p] = low[u];
          }
          continue;
        }
        dfe[dtop - 1] = nxt[e];
        const v = to[e];
        if (disc[v] === -1) {
          disc[v] = low[v] = timer++;
          sccSt[sccTop++] = v;
          inSt[v] = 1;
          dfn[dtop] = v;
          dfe[dtop] = head[v];
          dtop++;
        } else if (inSt[v]) {
          if (disc[v] < low[u]) low[u] = disc[v];
        }
      }
    }
    let ok = true;
    const res = new Array(n);
    for (let i = 0; i < pairs; i++) {
      if (comp[i << 1] === comp[(i << 1) | 1]) {
        ok = false;
        break;
      }
      if (comp[i << 1] < comp[(i << 1) | 1]) {
        res[i << 1] = '1';
        res[(i << 1) | 1] = '0';
      } else {
        res[i << 1] = '0';
        res[(i << 1) | 1] = '1';
      }
    }
    if (isOdd) res[n - 1] = '1';
    if (!ok) {
      print('impossible');
    } else {
      print('possible');
      print(res.join(''));
    }
  }
}

solve();
printAll();
