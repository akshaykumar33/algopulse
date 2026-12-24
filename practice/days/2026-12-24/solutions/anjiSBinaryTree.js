const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const nextStr = () => data[idx++];
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const s = nextStr();
  const left = new Int32Array(n + 1);
  const right = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    left[i] = nextInt();
    right[i] = nextInt();
  }
  const stNode = new Int32Array(n);
  const stCost = new Int32Array(n);
  let top = 0;
  stNode[top] = 1;
  stCost[top] = 0;
  top++;
  let ans = n;
  while (top > 0) {
    top--;
    const u = stNode[top];
    const c = stCost[top];
    const lu = left[u];
    const ru = right[u];
    if (lu === 0 && ru === 0) {
      if (c < ans) ans = c;
      continue;
    }
    const ch = s.charCodeAt(u - 1);
    if (lu !== 0) {
      stNode[top] = lu;
      stCost[top] = c + (ch === 76 ? 0 : 1);
      top++;
    }
    if (ru !== 0) {
      stNode[top] = ru;
      stCost[top] = c + (ch === 82 ? 0 : 1);
      top++;
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
