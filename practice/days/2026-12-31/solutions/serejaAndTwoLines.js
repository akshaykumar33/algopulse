const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);

const MAXV = 1000005;
const head = new Int32Array(MAXV);
head.fill(-1);
const rowCnt = new Int32Array(MAXV);
const rowStamp = new Int32Array(MAXV);
const colCnt = new Int32Array(MAXV);
const colStamp = new Int32Array(MAXV);
let stamp = 0;

const output = [];

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const N = readInt();
    const M = readInt();
    const sz = N * M;
    const nxt = new Int32Array(sz);
    const pr = new Int32Array(sz);
    const pc = new Int32Array(sz);
    const vals = [];

    for (let i = 0; i < N; i++) {
      for (let j = 0; j < M; j++) {
        const v = readInt();
        const id = i * M + j;
        pr[id] = i;
        pc[id] = j;
        if (head[v] === -1) vals.push(v);
        nxt[id] = head[v];
        head[v] = id;
      }
    }

    let ans = 0;
    const bestR = [];
    const bestC = [];

    for (let vi = 0; vi < vals.length; vi++) {
      const v = vals[vi];
      stamp++;
      let maxR = 0;
      let maxC = 0;
      bestR.length = 0;
      bestC.length = 0;

      for (let id = head[v]; id !== -1; id = nxt[id]) {
        const r = pr[id];
        const c = pc[id];
        if (rowStamp[r] !== stamp) {
          rowStamp[r] = stamp;
          rowCnt[r] = 1;
        } else {
          rowCnt[r]++;
        }
        const rc = rowCnt[r];
        if (rc > maxR) {
          maxR = rc;
          bestR.length = 0;
          bestR.push(r);
        } else if (rc === maxR) {
          bestR.push(r);
        }

        if (colStamp[c] !== stamp) {
          colStamp[c] = stamp;
          colCnt[c] = 1;
        } else {
          colCnt[c]++;
        }
        const cc = colCnt[c];
        if (cc > maxC) {
          maxC = cc;
          bestC.length = 0;
          bestC.push(c);
        } else if (cc === maxC) {
          bestC.push(c);
        }
      }

      const cand = maxR + maxC;
      if (cand > ans) {
        let hits = 0;
        for (let id = head[v]; id !== -1; id = nxt[id]) {
          if (rowCnt[pr[id]] === maxR && colCnt[pc[id]] === maxC) hits++;
        }
        const val = hits < bestR.length * bestC.length ? cand : cand - 1;
        if (val > ans) ans = val;
      }
      head[v] = -1;
    }

    output.push(ans);
  }
  console.log(output.join('\n'));
}

solve();
