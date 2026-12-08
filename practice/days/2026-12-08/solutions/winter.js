const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const m = +data[ptr++];
const q = +data[ptr++];
const head = new Int32Array(n + 1).fill(-1);
const to = new Int32Array(2 * m);
const nxt = new Int32Array(2 * m);
let ep = 0;
for (let i = 0; i < m; i++) {
  const u = +data[ptr++];
  const v = +data[ptr++];
  to[ep] = v; nxt[ep] = head[u]; head[u] = ep++;
  to[ep] = u; nxt[ep] = head[v]; head[v] = ep++;
}
const frozen = new Uint8Array(n + 1);
let queue = [];
const out = [];
for (let i = 0; i < q; i++) {
  const tp = +data[ptr++];
  const x = +data[ptr++];
  if (tp === 1) {
    if (!frozen[x]) {
      frozen[x] = 1;
      queue.push(x);
    }
  } else if (tp === 2) {
    let steps = x;
    while (steps > 0 && queue.length > 0) {
      const nxtQ = [];
      for (let qi = 0; qi < queue.length; qi++) {
        const u = queue[qi];
        for (let e = head[u]; e !== -1; e = nxt[e]) {
          const v = to[e];
          if (!frozen[v]) {
            frozen[v] = 1;
            nxtQ.push(v);
          }
        }
      }
      queue = nxtQ;
      steps--;
    }
  } else {
    out.push(frozen[x] ? 'YES' : 'NO');
  }
}
console.log(out.join('\n'));
