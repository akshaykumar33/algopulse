const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
function nextInt() {
  while (buf[pos] < 48) pos++;
  let v = 0;
  while (pos < buf.length && buf[pos] >= 48) v = v * 10 + buf[pos++] - 48;
  return v;
}

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const k = nextInt();
    let hub = 1, hv = 1, found = false;
    for (let i = 1; i <= k; i++) {
      const n = nextInt();
      const deg = new Int32Array(n + 1), nb = new Int32Array(n + 1);
      for (let j = 0; j < n - 1; j++) {
        const u = nextInt(), v = nextInt();
        deg[u]++; deg[v]++; nb[u] = v; nb[v] = u;
      }
      if (!found && n >= 2) {
        for (let u = 1; u <= n; u++) if (deg[u] === 1) { hub = i; hv = nb[u]; found = true; break; }
      }
    }
    for (let i = 1; i <= k; i++) if (i !== hub) out.push(i + ' 1 ' + hub + ' ' + hv);
  }
  console.log(out.join('\n'));
}

solve();
