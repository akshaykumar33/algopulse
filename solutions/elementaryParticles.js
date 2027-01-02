const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);

const lastPos = new Int32Array(150001).fill(-1);
const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Int32Array(n);
    let minDist = n + 1;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      if (lastPos[v] !== -1) {
        const d = i - lastPos[v];
        if (d < minDist) minDist = d;
      }
      lastPos[v] = i;
    }
    for (let i = 0; i < n; i++) lastPos[a[i]] = -1;
    output.push(minDist > n ? -1 : n - minDist);
  }
}

solve();
console.log(output.join('\n'));
