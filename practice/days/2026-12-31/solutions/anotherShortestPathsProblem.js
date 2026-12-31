const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let val = 0;
  while (pos < len && buf[pos] > 32) {
    val = val * 10 + (buf[pos++] - 48);
  }
  return val;
}

const out = [];
const T = nextInt();
for (let t = 0; t < T; t++) {
  const n = nextInt();
  const m = nextInt();
  const x = nextInt();
  const y = nextInt();
  const dx = n - 1;
  const dy = m - 1;
  if (dx === 0 || dy === 0) {
    out.push((dx + dy) * x);
    continue;
  }
  const a = dx < dy ? dx : dy;
  const b = dx > dy ? dx : dy;
  const d = b - a;
  const diagCost = y < 2 * x ? y : 2 * x;
  const pairCost = x < y ? x : y;
  const ans = a * diagCost + (d - (d & 1)) * pairCost + (d & 1) * x;
  out.push(ans);
}

console.log(out.join('\n'));
