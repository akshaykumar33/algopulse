const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const ch = new Array(n + 1);
    for (let i = 1; i <= n; i++) ch[i] = [];
    for (let i = 2; i <= n; i++) {
      const p = readInt();
      ch[p].push(i);
    }
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = readInt();

    const order = new Int32Array(n);
    let head = 0;
    let tail = 0;
    order[tail++] = 1;
    while (head < tail) {
      const u = order[head++];
      const cu = ch[u];
      for (let i = 0; i < cu.length; i++) {
        order[tail++] = cu[i];
      }
    }

    const mn = new Int32Array(n + 1);
    const mx = new Int32Array(n + 1);
    const sz = new Int32Array(n + 1);
    let ok = true;

    for (let idx = tail - 1; idx >= 0 && ok; idx--) {
      const u = order[idx];
      const cu = ch[u];
      const d = cu.length;
      if (d === 0) {
        mn[u] = a[u];
        mx[u] = a[u];
        sz[u] = 1;
        continue;
      }
      let l = 1e9;
      let r = 0;
      let s = 0;
      let drops = 0;
      for (let i = 0; i < d; i++) {
        const c = cu[i];
        if (mn[c] < l) l = mn[c];
        if (mx[c] > r) r = mx[c];
        s += sz[c];
      }
      if (r - l + 1 !== s) {
        ok = false;
        break;
      }
      if (d >= 2) {
        for (let i = 0; i < d; i++) {
          const cur = cu[i];
          const nxt = cu[i + 1 === d ? 0 : i + 1];
          if (mn[cur] > mn[nxt]) drops++;
        }
        if (drops !== 1) {
          ok = false;
          break;
        }
      }
      mn[u] = l;
      mx[u] = r;
      sz[u] = s;
    }

    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
