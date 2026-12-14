const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readInt = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    if (ptr >= len) return 0;
    let res = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };

  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return;

  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const b = new Int32Array(n * n);
    let sumA = 0;
    for (let i = 0; i < n; i++) {
      const row = i * n;
      for (let j = 0; j < n; j++) {
        const v = readInt();
        sumA += v;
        if (i <= j) {
          b[row + j] = v;
        } else {
          const jrow = j * n;
          if (v > b[jrow + i]) {
            b[jrow + i] = v;
            b[row + j] = v;
          } else {
            b[row + j] = b[jrow + i];
          }
        }
      }
    }

    if (n === 1) {
      out.push(0);
      continue;
    }

    const used = new Uint8Array(n);
    const maxW = new Int32Array(n).fill(-1);
    const edgeW = new Int32Array(n - 1);
    const edgeU = new Int32Array(n - 1);
    const edgeV = new Int32Array(n - 1);
    const par = new Int32Array(n).fill(-1);
    maxW[0] = 0;
    let ec = 0;

    for (let it = 0; it < n; it++) {
      let u = -1;
      let best = -1;
      for (let i = 0; i < n; i++) {
        if (!used[i] && maxW[i] > best) {
          best = maxW[i];
          u = i;
        }
      }
      used[u] = 1;
      if (par[u] !== -1) {
        edgeU[ec] = par[u];
        edgeV[ec] = u;
        edgeW[ec] = maxW[u];
        ec++;
      }
      const urow = u * n;
      for (let v = 0; v < n; v++) {
        if (!used[v] && b[urow + v] > maxW[v]) {
          maxW[v] = b[urow + v];
          par[v] = u;
        }
      }
    }

    const order = new Int32Array(ec);
    for (let i = 0; i < ec; i++) order[i] = i;
    order.sort((i, j) => edgeW[j] - edgeW[i]);

    const dsu = new Int32Array(n);
    const sz = new Int32Array(n).fill(1);
    for (let i = 0; i < n; i++) dsu[i] = i;

    const find = (x) => {
      while (dsu[x] !== x) {
        dsu[x] = dsu[dsu[x]];
        x = dsu[x];
      }
      return x;
    };

    let totalC = 0;
    for (let k = 0; k < ec; k++) {
      const idx = order[k];
      const ru = find(edgeU[idx]);
      const rv = find(edgeV[idx]);
      totalC += 2 * edgeW[idx] * sz[ru] * sz[rv];
      if (sz[ru] < sz[rv]) {
        dsu[ru] = rv;
        sz[rv] += sz[ru];
      } else {
        dsu[rv] = ru;
        sz[ru] += sz[rv];
      }
    }

    out.push(totalC - sumA);
  }

  console.log(out.join('\n'));
}

solve();
