const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!input[0]) return;
  const n = readInt();
  const edgeCap = 2 * Math.max(0, n - 1);
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(edgeCap);
  const next = new Int32Array(edgeCap);
  let ec = 0;

  for (let i = 0; i < n - 1; i++) {
    const u = readInt();
    const v = readInt();
    to[ec] = v;
    next[ec] = head[u];
    head[u] = ec++;
    to[ec] = u;
    next[ec] = head[v];
    head[v] = ec++;
  }

  const a = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) {
    a[i] = readInt();
  }

  const q = readInt();
  const qHead = new Int32Array(n + 1).fill(-1);
  const qNext = new Int32Array(q);
  const qS = new Float64Array(q);
  const ans = new Int32Array(q);

  for (let i = 0; i < q; i++) {
    const x = readInt();
    const s = readInt();
    if (x >= 1 && x <= n) {
      qS[i] = s;
      qNext[i] = qHead[x];
      qHead[x] = i;
    }
  }

  const parent = new Int32Array(n + 1);
  const order = new Int32Array(n);
  let ordLen = 0;
  order[ordLen++] = 1;
  parent[1] = -1;

  for (let i = 0; i < ordLen; i++) {
    const u = order[i];
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (v === parent[u]) continue;
      parent[v] = u;
      order[ordLen++] = v;
    }
  }

  const dpArr = new Array(n + 1);
  const dpOff = new Float64Array(n + 1);

  for (let i = ordLen - 1; i >= 0; i--) {
    const u = order[i];
    let heavy = 0;
    let maxLen = 0;

    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (v === parent[u]) continue;
      const lenV = dpArr[v].length;
      if (lenV > maxLen) {
        maxLen = lenV;
        heavy = v;
      }
    }

    let arr;
    let off;
    if (heavy === 0) {
      arr = [0];
      off = a[u];
    } else {
      arr = dpArr[heavy];
      off = dpOff[heavy];
      dpArr[heavy] = null;
      const lenU = arr.length;

      for (let e = head[u]; e !== -1; e = next[e]) {
        const v = to[e];
        if (v === parent[u] || v === heavy) continue;
        const arrV = dpArr[v];
        const lenV = arrV.length;
        const diff = dpOff[v] - off;
        for (let k = 1; k <= lenV; k++) {
          const cand = arrV[lenV - k] + diff;
          const idx = lenU - k;
          if (cand < arr[idx]) arr[idx] = cand;
        }
        dpArr[v] = null;
      }

      arr.push(-off);
      off += a[u];
    }

    dpArr[u] = arr;
    dpOff[u] = off;

    const len = arr.length;
    const minVal = arr[len - 1];
    const maxVal = arr[0];

    for (let qi = qHead[u]; qi !== -1; qi = qNext[qi]) {
      const target = qS[qi] - off;
      if (minVal > target) {
        ans[qi] = 0;
      } else if (maxVal <= target) {
        ans[qi] = len;
      } else {
        let lo = 1;
        let hi = len;
        let best = 0;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          if (arr[len - mid] <= target) {
            best = mid;
            lo = mid + 1;
          } else {
            hi = mid - 1;
          }
        }
        ans[qi] = best;
      }
    }
  }

  for (let i = 0; i < q; i++) {
    print(ans[i]);
  }
}

solve();
printAll();
