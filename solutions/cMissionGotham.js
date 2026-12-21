'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

function solve() {
  const n = nextInt();
  const cap = new Float64Array(n + 2);
  const nxt = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) {
    cap[i] = nextInt();
    nxt[i] = i;
  }
  nxt[n + 1] = n + 1;

  function find(x) {
    let r = x;
    while (nxt[r] !== r) r = nxt[r];
    let c = x;
    while (nxt[c] !== r) {
      const p = nxt[c];
      nxt[c] = r;
      c = p;
    }
    return r;
  }

  const q = nextInt();
  const out = new Array(q);
  for (let qi = 0; qi < q; qi++) {
    const x = nextInt();
    let k = nextInt();
    let dist = 0;
    let cur = find(x);
    while (cur <= n && k > 0) {
      if (cap[cur] <= k) {
        const take = cap[cur];
        dist += take * (cur - x);
        k -= take;
        cap[cur] = 0;
        nxt[cur] = find(cur + 1);
        cur = nxt[cur];
      } else {
        dist += k * (cur - x);
        cap[cur] -= k;
        k = 0;
      }
    }
    out[qi] = dist;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
