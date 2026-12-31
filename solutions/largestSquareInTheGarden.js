const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);

function solve() {
  const N = readInt();
  const A = new Int32Array(N);
  const B = new Int32Array(N);
  for (let i = 0; i < N; i++) {
    A[i] = readInt();
    B[i] = readInt();
  }

  const dqMax = new Int32Array(N);
  let hA = 0;
  let tA = 0;
  const dqMin = new Int32Array(N);
  let hB = 0;
  let tB = 0;

  let l = 0;
  let ans = 0;
  for (let r = 0; r < N; r++) {
    const ar = A[r];
    while (hA < tA && A[dqMax[tA - 1]] <= ar) tA--;
    dqMax[tA++] = r;

    const br = B[r];
    while (hB < tB && B[dqMin[tB - 1]] >= br) tB--;
    dqMin[tB++] = r;

    while (l <= r && B[dqMin[hB]] - A[dqMax[hA]] + 1 < r - l + 1) {
      l++;
      if (dqMax[hA] < l) hA++;
      if (dqMin[hB] < l) hB++;
    }
    const len = r - l + 1;
    if (len > ans) ans = len;
  }

  console.log(ans);
}

solve();
