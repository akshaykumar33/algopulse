const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const lens = new Int32Array(n);
    const lists = new Array(n);
    const mult = new Int32Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const ai = nextInt();
      lens[i] = ai;
      total += ai;
      const arr = new Int32Array(ai);
      for (let j = 0; j < ai; j++) arr[j] = nextInt();
      lists[i] = arr;
    }
    const seq = new Int32Array(total);
    for (let i = 0; i < total; i++) seq[i] = nextInt();

    let P = 1;
    for (let i = n - 1; i >= 0; i--) {
      mult[i] = P;
      P *= lens[i] + 1;
    }

    const vis = new Uint8Array(P);
    const stState = new Int32Array(P);
    const stDepth = new Int32Array(P);
    const stPtrs = new Int32Array(n);
    let top = 0;

    let startState = 0;
    for (let i = 0; i < n; i++) startState += lens[i] * mult[i];

    vis[startState] = 1;
    stState[top] = startState;
    stDepth[top] = 0;
    top++;

    let found = false;
    while (top > 0) {
      top--;
      const state = stState[top];
      const depth = stDepth[top];
      if (depth === total) {
        found = true;
        break;
      }
      const target = seq[depth];
      let rem = state;
      for (let i = 0; i < n; i++) {
        const m = mult[i];
        const c = (rem / m) | 0;
        rem -= c * m;
        if (c > 0 && lists[i][c - 1] === target) {
          const ns = state - m;
          if (!vis[ns]) {
            vis[ns] = 1;
            stState[top] = ns;
            stDepth[top] = depth + 1;
            top++;
          }
        }
      }
    }
    out.push(found ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}

solve();
