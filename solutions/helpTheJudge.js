const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let neg = false;
  if (buf[pos] === 45) {
    neg = true;
    pos++;
  }
  let val = 0;
  while (pos < len && buf[pos] > 32) {
    val = val * 10 + (buf[pos++] - 48);
  }
  return neg ? -val : val;
}

const T = nextInt();
const out = [];

for (let t = 0; t < T; t++) {
  const n = nextInt();
  const k = nextInt();
  const V = 2 * n;
  const head = new Int32Array(V);
  head.fill(-1);
  const to = new Int32Array(2 * k);
  const nxt = new Int32Array(2 * k);
  let ec = 0;

  function lit(x) {
    return x > 0 ? (x - 1) << 1 : ((-x - 1) << 1) | 1;
  }

  for (let i = 0; i < k; i++) {
    const u = lit(nextInt());
    const v = lit(nextInt());
    to[ec] = v;
    nxt[ec] = head[u ^ 1];
    head[u ^ 1] = ec++;
    to[ec] = u;
    nxt[ec] = head[v ^ 1];
    head[v ^ 1] = ec++;
  }

  const disc = new Int32Array(V);
  const low = new Int32Array(V);
  const comp = new Int32Array(V);
  comp.fill(-1);
  const onStack = new Uint8Array(V);
  const tarjanStack = new Int32Array(V);
  let tsp = 0;
  let timer = 0;
  let sccCnt = 0;

  const callNode = new Int32Array(V);
  const callEdge = new Int32Array(V);
  let csp = 0;

  for (let start = 0; start < V; start++) {
    if (disc[start] !== 0) continue;
    disc[start] = low[start] = ++timer;
    tarjanStack[tsp++] = start;
    onStack[start] = 1;
    callNode[csp] = start;
    callEdge[csp] = head[start];
    csp++;

    while (csp > 0) {
      const top = csp - 1;
      const u = callNode[top];
      const e = callEdge[top];
      if (e !== -1) {
        callEdge[top] = nxt[e];
        const v = to[e];
        if (disc[v] === 0) {
          disc[v] = low[v] = ++timer;
          tarjanStack[tsp++] = v;
          onStack[v] = 1;
          callNode[csp] = v;
          callEdge[csp] = head[v];
          csp++;
        } else if (onStack[v]) {
          if (disc[v] < low[u]) low[u] = disc[v];
        }
      } else {
        if (low[u] === disc[u]) {
          while (true) {
            const v = tarjanStack[--tsp];
            onStack[v] = 0;
            comp[v] = sccCnt;
            if (v === u) break;
          }
          sccCnt++;
        }
        csp--;
        if (csp > 0) {
          const p = callNode[csp - 1];
          if (low[u] < low[p]) low[p] = low[u];
        }
      }
    }
  }

  let conflict = false;
  for (let i = 0; i < n; i++) {
    if (comp[i << 1] === comp[(i << 1) | 1]) {
      conflict = true;
      break;
    }
  }
  if (conflict) {
    out.push('CONFLICT');
    continue;
  }

  const inF = new Uint8Array(V);
  const compInF = new Uint8Array(sccCnt);
  for (let u = 0; u < V; u++) {
    if (comp[u] > comp[u ^ 1]) {
      inF[u] = 1;
      compInF[comp[u]] = 1;
    }
  }

  const isSink = new Uint8Array(sccCnt);
  isSink.fill(1);
  const hasSelfNeg = new Uint8Array(sccCnt);

  for (let u = 0; u < V; u++) {
    if (!inF[u]) continue;
    const cu = comp[u];
    const negCu = comp[u ^ 1];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      const cv = comp[v];
      if (inF[v]) {
        if (cv !== cu) isSink[cu] = 0;
      } else {
        if (cv === negCu) hasSelfNeg[cu] = 1;
      }
    }
  }

  let unique = true;
  for (let c = 0; c < sccCnt; c++) {
    if (compInF[c] && isSink[c] && !hasSelfNeg[c]) {
      unique = false;
      break;
    }
  }
  out.push(unique ? 'UNIQUE' : 'MULTIPLE');
}

console.log(out.join('\n'));
