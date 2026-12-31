const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

function solve() {
  const N = readInt();
  const M = readInt();
  const rows = new Array(N);
  for (let i = 0; i < N; i++) {
    rows[i] = readStr();
  }
  const stride = M + 2;
  const diff = new Uint8Array((N + 2) * stride);
  const Q = readInt();
  for (let i = 0; i < Q; i++) {
    const x1 = readInt();
    const y1 = readInt();
    const x2 = readInt();
    const y2 = readInt();
    const r1 = x1 * stride;
    const r2 = (x2 + 1) * stride;
    diff[r1 + y1] ^= 1;
    diff[r1 + y2 + 1] ^= 1;
    diff[r2 + y1] ^= 1;
    diff[r2 + y2 + 1] ^= 1;
  }

  const out = new Array(N);
  for (let i = 1; i <= N; i++) {
    const r = i * stride;
    const pr = r - stride;
    const s = rows[i - 1];
    const line = new Array(M);
    for (let j = 1; j <= M; j++) {
      const v = diff[r + j] ^ diff[pr + j] ^ diff[r + j - 1] ^ diff[pr + j - 1];
      diff[r + j] = v;
      const orig = s.charCodeAt(j - 1) - 48;
      line[j - 1] = orig ^ v;
    }
    out[i - 1] = line.join('');
  }
  console.log(out.join('\n'));
}

solve();
