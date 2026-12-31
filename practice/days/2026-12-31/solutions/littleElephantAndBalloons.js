const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);

const output = [];

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const N = readInt();
    const M = readInt();
    const cnt = new Int32Array(41);
    const sum = new Float64Array(41);
    for (let i = 0; i < N; i++) {
      const c = readInt();
      const p = readInt();
      cnt[c]++;
      sum[c] += p;
    }

    const dpCnt = new Float64Array(41);
    const dpSum = new Float64Array(41);
    dpCnt[0] = 1;
    let colors = 0;

    for (let c = 1; c <= 40; c++) {
      if (cnt[c] === 0) continue;
      colors++;
      const half = Math.pow(2, cnt[c] - 1);
      const w = half * 2 - 1;
      const s = sum[c] * half;
      for (let k = colors; k >= 1; k--) {
        dpSum[k] += dpSum[k - 1] * w + dpCnt[k - 1] * s;
        dpCnt[k] += dpCnt[k - 1] * w;
      }
    }

    let num = 0;
    let den = 0;
    for (let k = M; k <= colors; k++) {
      num += dpSum[k];
      den += dpCnt[k];
    }
    output.push((num / den).toFixed(9));
  }
  console.log(output.join('\n'));
}

solve();
