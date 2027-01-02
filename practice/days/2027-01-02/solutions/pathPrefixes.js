const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextInt = () => Number(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(n);
    const next = new Int32Array(n);
    const ea = new Float64Array(n + 1);
    const eb = new Float64Array(n + 1);
    let ec = 0;
    for (let j = 2; j <= n; j++) {
      const p = nextInt();
      ea[j] = nextInt();
      eb[j] = nextInt();
      to[ec] = j;
      next[ec] = head[p];
      head[p] = ec++;
    }
    const ans = new Int32Array(n + 1);
    const prefB = new Float64Array(n + 1);
    const stackNode = new Int32Array(n + 1);
    const stackEdge = new Int32Array(n + 1);
    const stackDepth = new Int32Array(n + 1);
    const stackA = new Float64Array(n + 1);
    let top = 0;
    stackNode[0] = 1;
    stackEdge[0] = head[1];
    stackDepth[0] = 0;
    stackA[0] = 0;
    prefB[0] = 0;
    while (top >= 0) {
      const e = stackEdge[top];
      if (e === -1) {
        top--;
        continue;
      }
      stackEdge[top] = next[e];
      const v = to[e];
      const d = stackDepth[top] + 1;
      const sumA = stackA[top] + ea[v];
      const sumB = prefB[d - 1] + eb[v];
      prefB[d] = sumB;
      let lo = 0;
      let hi = d;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (prefB[mid] <= sumA) lo = mid;
        else hi = mid - 1;
      }
      ans[v] = lo;
      top++;
      stackNode[top] = v;
      stackEdge[top] = head[v];
      stackDepth[top] = d;
      stackA[top] = sumA;
    }
    const res = new Array(n - 1);
    for (let i = 2; i <= n; i++) res[i - 2] = ans[i];
    print(res.join(' '));
  }
}

solve();
printAll();
