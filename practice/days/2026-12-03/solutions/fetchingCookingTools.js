const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const cx = parseInt(toks[ptr++], 10);
      const cy = parseInt(toks[ptr++], 10);
      const tx = parseInt(toks[ptr++], 10);
      const ty = parseInt(toks[ptr++], 10);
      pts.push([tx, ty]);
      pts.push([cx, cy]);
    }
    const home = 2 * n;
    pts.push([0, 0]);
    const dist = Array.from({ length: home + 1 }, () => new Int32Array(home + 1));
    for (let i = 0; i <= home; i++) {
      for (let j = 0; j <= home; j++) {
        dist[i][j] = Math.abs(pts[i][0] - pts[j][0]) + Math.abs(pts[i][1] - pts[j][1]);
      }
    }
    const pow3 = new Int32Array(n + 1);
    pow3[0] = 1;
    for (let i = 1; i <= n; i++) pow3[i] = pow3[i - 1] * 3;
    const totalStates = pow3[n];
    const numPos = home + 1;
    const dp = new Int32Array(totalStates * numPos).fill(1e9);
    const q = [];
    const inQ = new Uint8Array(totalStates * numPos);
    dp[home] = 0;
    q.push(home);
    inQ[home] = 1;
    for (let h = 0; h < q.length; h++) {
      const id = q[h];
      inQ[id] = 0;
      const state = Math.floor(id / numPos);
      const pos = id % numPos;
      const curD = dp[id];
      let held = 0;
      let tmp = state;
      const stArr = new Int32Array(n);
      for (let i = 0; i < n; i++) {
        stArr[i] = tmp % 3;
        if (stArr[i] === 1) held++;
        tmp = Math.floor(tmp / 3);
      }
      for (let i = 0; i < n; i++) {
        if (stArr[i] === 0 && held < 2) {
          const ns = state + pow3[i];
          const np = 2 * i;
          const nid = ns * numPos + np;
          const nd = curD + dist[pos][np];
          if (nd < dp[nid]) {
            dp[nid] = nd;
            if (!inQ[nid]) {
              inQ[nid] = 1;
              q.push(nid);
            }
          }
        } else if (stArr[i] === 1) {
          const ns = state + pow3[i];
          const np = 2 * i + 1;
          const nid = ns * numPos + np;
          const nd = curD + dist[pos][np];
          if (nd < dp[nid]) {
            dp[nid] = nd;
            if (!inQ[nid]) {
              inQ[nid] = 1;
              q.push(nid);
            }
          }
        }
      }
    }
    const finalState = totalStates - 1;
    let ans = 1e9;
    for (let pos = 0; pos < numPos; pos++) {
      const cand = dp[finalState * numPos + pos] + dist[pos][home];
      if (cand < ans) ans = cand;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
