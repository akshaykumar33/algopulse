const fs = require('fs');
const raw = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(raw[ptr++], 10);

const out = [];
const tc = readInt();
for (let t = 0; t < tc; t++) {
  const n = readInt();
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(2 * n);
  const next = new Int32Array(2 * n);
  let ec = 0;
  for (let i = 0; i < n - 1; i++) {
    const u = readInt();
    const v = readInt();
    to[ec] = v; next[ec] = head[u]; head[u] = ec++;
    to[ec] = u; next[ec] = head[v]; head[v] = ec++;
  }
  const dist = new Int32Array(n + 1).fill(-1);
  const q = new Int32Array(n);
  const cnt = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  q[qt++] = 1;
  dist[1] = 0;
  let maxD = 0;
  while (qh < qt) {
    const u = q[qh++];
    const d = dist[u];
    cnt[d]++;
    if (d > maxD) maxD = d;
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      if (dist[v] === -1) {
        dist[v] = d + 1;
        q[qt++] = v;
      }
    }
  }
  let top = 0;
  let bot = maxD;
  let turns = 0;
  let alice = true;
  while (top <= bot) {
    turns++;
    if (alice) {
      top++;
    } else {
      cnt[bot]--;
      if (cnt[bot] === 0) bot--;
    }
    alice = !alice;
  }
  out.push(turns);
}
console.log(out.join('\n'));
