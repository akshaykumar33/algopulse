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
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = parseInt(tokens[ptr++], 10);

    const head = new Int32Array(n + 1);
    const nxt = new Int32Array(n + 1);
    for (let i = n; i >= 1; i--) {
      const v = a[i];
      nxt[i] = head[v];
      head[v] = i;
    }

    let ans = 0;
    let actPos = new Int32Array(n + 1);
    let actWt = new Int32Array(n + 1);
    let nxtPos = new Int32Array(n + 1);
    let nxtWt = new Int32Array(n + 1);
    let actLen = 0;

    let prevP = 0;
    for (let p = head[1]; p !== 0; p = nxt[p]) {
      const w = p - prevP;
      ans += w * (n - p + 1);
      actPos[actLen] = p;
      actWt[actLen] = w;
      actLen++;
      prevP = p;
    }

    for (let k = 2; k <= n; k++) {
      if (actLen === 0 || head[k] === 0) break;
      let y = head[k];
      let i = 0;
      let newLen = 0;
      while (y !== 0) {
        let w = 0;
        while (i < actLen && actPos[i] < y) {
          w += actWt[i];
          i++;
        }
        if (w > 0) {
          ans += w * (n - y + 1);
          nxtPos[newLen] = y;
          nxtWt[newLen] = w;
          newLen++;
        }
        y = nxt[y];
      }
      let tmp = actPos;
      actPos = nxtPos;
      nxtPos = tmp;
      tmp = actWt;
      actWt = nxtWt;
      nxtWt = tmp;
      actLen = newLen;
    }

    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
