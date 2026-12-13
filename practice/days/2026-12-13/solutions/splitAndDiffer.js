const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);

    const endVal = new Int32Array(4 * n);
    const candUsed = new Int8Array(4 * n);
    const prevNode = new Int32Array(4 * n);
    const stepStart = new Int32Array(n);
    const stepLen = new Int8Array(n);
    let nodeCnt = 0;
    let ok = true;

    for (let i = 0; i < n; i++) {
      const x = a[i];
      const numCands = x <= 2 ? 1 : (x === 3 ? 3 : 4);
      const sStart = nodeCnt;
      stepStart[i] = sStart;
      const pStart = i > 0 ? stepStart[i - 1] : 0;
      const pLen = i > 0 ? stepLen[i - 1] : 0;

      for (let c = 0; c < numCands; c++) {
        let first = x;
        let last = x;
        if (c === 1) {
          first = 1;
          last = x - 1;
        } else if (c === 2) {
          first = x - 1;
          last = 1;
        } else if (c === 3) {
          first = 1;
          last = 1;
        }

        let matchedPrev = -1;
        if (i === 0) {
          matchedPrev = 0;
        } else {
          for (let p = 0; p < pLen; p++) {
            const pIdx = pStart + p;
            if (endVal[pIdx] !== first) {
              matchedPrev = pIdx;
              break;
            }
          }
        }
        if (matchedPrev === -1) continue;

        let dup = false;
        for (let q = sStart; q < nodeCnt; q++) {
          if (endVal[q] === last) {
            dup = true;
            break;
          }
        }
        if (!dup) {
          endVal[nodeCnt] = last;
          candUsed[nodeCnt] = c;
          prevNode[nodeCnt] = matchedPrev;
          nodeCnt++;
        }
      }

      stepLen[i] = nodeCnt - sStart;
      if (stepLen[i] === 0) {
        ok = false;
        break;
      }
    }

    if (!ok) {
      out.push('-1');
      continue;
    }

    const chosen = new Int8Array(n);
    let cur = stepStart[n - 1];
    for (let i = n - 1; i >= 0; i--) {
      chosen[i] = candUsed[cur];
      cur = prevNode[cur];
    }

    const res = [];
    for (let i = 0; i < n; i++) {
      const x = a[i];
      const c = chosen[i];
      if (c === 0) res.push(x);
      else if (c === 1) {
        res.push(1);
        res.push(x - 1);
      } else if (c === 2) {
        res.push(x - 1);
        res.push(1);
      } else {
        res.push(1);
        res.push(x - 2);
        res.push(1);
      }
    }
    out.push(String(res.length));
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
