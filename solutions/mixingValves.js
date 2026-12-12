const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

function nextStr() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const s = new Array(n);
    for (let i = 0; i < n; i++) s[i] = nextStr();
    const m = n - 1;
    const dir = new Int8Array(m - 1);
    let ok = true;
    for (let v = 0; v < m - 1; v++) {
      const a = s[v + 2].charCodeAt(v);
      const b = s[v].charCodeAt(v + 2);
      if (a === b) {
        ok = false;
        break;
      }
      dir[v] = a === 49 ? 1 : -1;
    }
    if (!ok) {
      print('NO');
      continue;
    }
    const indeg = new Int32Array(m);
    for (let v = 0; v < m - 1; v++) {
      if (dir[v] === 1) indeg[v + 1]++;
      else indeg[v]++;
    }
    const q = new Int32Array(m);
    let qh = 0;
    let qt = 0;
    for (let v = 0; v < m; v++) {
      if (indeg[v] === 0) q[qt++] = v;
    }
    const ord = new Int32Array(m);
    let oi = 0;
    while (qh < qt) {
      const u = q[qh++];
      ord[oi++] = u;
      if (u < m - 1 && dir[u] === 1) {
        if (--indeg[u + 1] === 0) q[qt++] = u + 1;
      }
      if (u > 0 && dir[u - 1] === -1) {
        if (--indeg[u - 1] === 0) q[qt++] = u - 1;
      }
    }
    const L = new Int32Array(n);
    const R = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      L[i] = i;
      R[i] = i;
    }
    for (let i = 0; i < m; i++) {
      const v = ord[i];
      const nl = L[v] < L[v + 1] ? L[v] : L[v + 1];
      const nr = R[v] > R[v + 1] ? R[v] : R[v + 1];
      L[v] = nl;
      L[v + 1] = nl;
      R[v] = nr;
      R[v + 1] = nr;
    }
    for (let i = 0; i < n && ok; i++) {
      const row = s[i];
      const li = L[i];
      const ri = R[i];
      for (let j = 0; j < n; j++) {
        const exp = j >= li && j <= ri ? 49 : 48;
        if (row.charCodeAt(j) !== exp) {
          ok = false;
          break;
        }
      }
    }
    if (!ok) {
      print('NO');
    } else {
      print('YES');
      const res = new Array(m);
      for (let i = 0; i < m; i++) res[i] = ord[i] + 1;
      print(res.join(' '));
    }
  }
}

solve();
printAll();
