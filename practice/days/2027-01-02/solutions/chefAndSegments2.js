const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  return val;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const raw = new Int32Array(n);
    const vals = new Map();
    const a = new Int32Array(n);
    let m = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      raw[i] = v;
      let id = vals.get(v);
      if (id === undefined) {
        id = m++;
        vals.set(v, id);
      }
      a[i] = id;
    }

    const posList = new Array(m);
    for (let i = 0; i < m; i++) posList[i] = [];
    for (let i = 0; i < n; i++) posList[a[i]].push(i);

    const parent = new Int32Array(n);
    const sz = new Int32Array(n);
    const active = new Uint8Array(n);
    const first = new Int32Array(m);

    function find(x) {
      let r = x;
      while (parent[r] !== r) r = parent[r];
      while (parent[x] !== r) {
        const p = parent[x];
        parent[x] = r;
        x = p;
      }
      return r;
    }

    function tri(k) {
      return (k * (k + 1)) >> 1;
    }

    let ans = 0;
    for (let l = 0; l < n; l++) {
      for (let i = 0; i < m; i++) first[i] = -1;
      for (let i = l; i < n; i++) {
        const v = a[i];
        if (first[v] === -1) first[v] = i;
        parent[i] = i;
        sz[i] = 0;
        active[i] = 0;
      }

      let cur = 0;
      for (let b = n - 2; b >= l; b--) {
        const val = a[b + 1];
        if (first[val] === b + 1) {
          const list = posList[val];
          for (let idx = 0; idx < list.length; idx++) {
            const j = list[idx];
            if (j <= b) continue;
            active[j] = 1;
            sz[j] = 1;
            cur += 1;
            if (j > l && active[j - 1]) {
              const r1 = find(j - 1);
              const r2 = find(j);
              cur -= tri(sz[r1]) + tri(sz[r2]);
              parent[r2] = r1;
              sz[r1] += sz[r2];
              cur += tri(sz[r1]);
            }
            if (j + 1 < n && active[j + 1]) {
              const r1 = find(j);
              const r2 = find(j + 1);
              cur -= tri(sz[r1]) + tri(sz[r2]);
              parent[r2] = r1;
              sz[r1] += sz[r2];
              cur += tri(sz[r1]);
            }
          }
        }
        ans += cur;
      }
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
