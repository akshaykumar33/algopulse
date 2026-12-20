const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const n = Number(input[ptr++]);
  const s = new Int32Array(n);
  const tr = new Int32Array(n);
  for (let i = 0; i < n; i++) s[i] = Number(input[ptr++]);
  for (let i = 0; i < n; i++) tr[i] = Number(input[ptr++]);

  const mate1 = new Int32Array(n).fill(-1);
  const mate2 = new Int32Array(n).fill(-1);
  for (let i = 0; i + 1 < n; i += 2) {
    const a = s[i];
    const b = s[i + 1];
    mate1[a] = b;
    mate1[b] = a;
    const c = tr[i];
    const d = tr[i + 1];
    mate2[c] = d;
    mate2[d] = c;
  }

  const color = new Int8Array(n).fill(-1);
  const queue = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    if (color[i] !== -1) continue;
    color[i] = 0;
    let head = 0;
    let tail = 0;
    queue[tail++] = i;
    while (head < tail) {
      const u = queue[head++];
      const nc = color[u] ^ 1;
      const v1 = mate1[u];
      if (v1 !== -1 && color[v1] === -1) {
        color[v1] = nc;
        queue[tail++] = v1;
      }
      const v2 = mate2[u];
      if (v2 !== -1 && color[v2] === -1) {
        color[v2] = nc;
        queue[tail++] = v2;
      }
    }
  }

  let res = '';
  for (let i = 0; i < n; i++) {
    res += color[i] === 0 ? 'A' : 'B';
  }
  out.push(res);
}

console.log(out.join('\n'));
