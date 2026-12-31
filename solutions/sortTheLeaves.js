const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);

const output = [];

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const N = readInt();
    const lc = new Int32Array(N + 1);
    const rc = new Int32Array(N + 1);
    for (let i = 1; i <= N; i++) {
      lc[i] = readInt();
      rc[i] = readInt();
    }

    const order = new Int32Array(N);
    let oLen = 0;
    const stack = new Int32Array(N);
    let sp = 0;
    stack[sp++] = 1;
    while (sp > 0) {
      const u = stack[--sp];
      order[oLen++] = u;
      if (lc[u] !== -1) {
        stack[sp++] = lc[u];
        stack[sp++] = rc[u];
      }
    }

    const mn = new Int32Array(N + 1);
    const mx = new Int32Array(N + 1);
    let swaps = 0;
    let ok = true;

    for (let i = oLen - 1; i >= 0; i--) {
      const u = order[i];
      if (lc[u] === -1) {
        mn[u] = rc[u];
        mx[u] = rc[u];
      } else {
        const l = lc[u];
        const r = rc[u];
        if (mx[l] < mn[r]) {
          mn[u] = mn[l];
          mx[u] = mx[r];
        } else if (mx[r] < mn[l]) {
          swaps++;
          mn[u] = mn[r];
          mx[u] = mx[l];
        } else {
          ok = false;
          break;
        }
      }
    }

    output.push(ok ? swaps : -1);
  }
  console.log(output.join('\n'));
}

solve();
