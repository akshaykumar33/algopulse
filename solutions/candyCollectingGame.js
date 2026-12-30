'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!data[0]) return;
  const T = readInt();
  const MAX = 50;
  const dp = new Float64Array(MAX * MAX * MAX * MAX);
  const rPref = new Float64Array(MAX * (MAX + 1));
  const cPref = new Float64Array(MAX * (MAX + 1));

  for (let t = 0; t < T; t++) {
    const N = readInt();
    const M = readInt();
    const S = MAX + 1;
    let total = 0;

    for (let i = 0; i < N; i++) {
      rPref[i * S] = 0;
    }
    for (let j = 0; j < M; j++) {
      cPref[j * S] = 0;
    }
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < M; j++) {
        const v = readInt();
        total += v;
        rPref[i * S + j + 1] = rPref[i * S + j] + v;
        cPref[j * S + i + 1] = cPref[j * S + i] + v;
      }
    }

    const totalRC = N + M;
    const M2 = M * M;
    const M3 = M2 * N;

    const getIdx = (r1, r2, c1, c2) => ((r1 * N + r2) * M + c1) * M + c2;

    for (let h = 1; h <= N; h++) {
      const rLim = N - h;
      for (let w = 1; w <= M; w++) {
        const cLim = M - w;
        const isAlice = ((totalRC - h - w) & 1) === 0;
        for (let r1 = 0; r1 <= rLim; r1++) {
          const r2 = r1 + h - 1;
          const r1Base = r1 * S;
          const r2Base = r2 * S;
          const rowBase = (r1 * N + r2) * M2;
          const topRowBase = h > 1 ? ((r1 + 1) * N + r2) * M2 : 0;
          const botRowBase = h > 1 ? (r1 * N + (r2 - 1)) * M2 : 0;
          for (let c1 = 0; c1 <= cLim; c1++) {
            const c2 = c1 + w - 1;
            const sTop = rPref[r1Base + c2 + 1] - rPref[r1Base + c1];
            const sBot = rPref[r2Base + c2 + 1] - rPref[r2Base + c1];
            const sLeft = cPref[c1 * S + r2 + 1] - cPref[c1 * S + r1];
            const sRight = cPref[c2 * S + r2 + 1] - cPref[c2 * S + r1];

            let val;
            if (isAlice) {
              let best = sTop;
              let choice = 0;
              if (sBot < best) {
                best = sBot;
                choice = 1;
              }
              if (sLeft < best) {
                best = sLeft;
                choice = 2;
              }
              if (sRight < best) {
                best = sRight;
                choice = 3;
              }
              if (choice === 0) val = h > 1 ? dp[topRowBase + c1 * M + c2] : 0;
              else if (choice === 1) val = h > 1 ? dp[botRowBase + c1 * M + c2] : 0;
              else if (choice === 2) val = w > 1 ? dp[rowBase + (c1 + 1) * M + c2] : 0;
              else val = w > 1 ? dp[rowBase + c1 * M + (c2 - 1)] : 0;
            } else {
              const vTop = sTop + (h > 1 ? dp[topRowBase + c1 * M + c2] : 0);
              const vBot = sBot + (h > 1 ? dp[botRowBase + c1 * M + c2] : 0);
              const vLeft = sLeft + (w > 1 ? dp[rowBase + (c1 + 1) * M + c2] : 0);
              const vRight = sRight + (w > 1 ? dp[rowBase + c1 * M + (c2 - 1)] : 0);
              val = vTop;
              if (vBot > val) val = vBot;
              if (vLeft > val) val = vLeft;
              if (vRight > val) val = vRight;
            }
            dp[rowBase + c1 * M + c2] = val;
          }
        }
      }
    }

    const bob = dp[getIdx(0, N - 1, 0, M - 1)];
    const alice = total - bob;
    if (bob === alice) print(total);
    else print(bob > alice ? bob : alice);
  }
}

solve();
printAll();
