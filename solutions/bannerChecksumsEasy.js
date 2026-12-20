const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = Number(tokens[idx++]);
    const m = Number(tokens[idx++]);
    const rx = new Uint8Array(n);
    const cx = new Uint8Array(m);
    let xorR = 0;
    let xorC = 0;
    for (let i = 0; i < n; i++) {
      rx[i] = Number(tokens[idx++]);
      idx += 2;
      xorR ^= rx[i];
    }
    for (let j = 0; j < m; j++) {
      cx[j] = Number(tokens[idx++]);
      idx += 2;
      xorC ^= cx[j];
    }
    if (xorR !== xorC) {
      out.push('-1');
      continue;
    }

    const useT = n > m;
    const R = useT ? m : n;
    const C = useT ? n : m;
    const tr = useT ? cx : rx;
    const tc = useT ? rx : cx;

    const mat = new Array(R);
    for (let i = 0; i < R; i++) mat[i] = new Uint8Array(C);
    const rs = new Int32Array(R);
    const cs = new Int32Array(C);
    const cc = new Uint8Array(C);

    const mSet = (r, c) => {
      mat[r][c] = 1;
      rs[r]++;
      cs[c]++;
      cc[c] ^= 1;
    };
    const mFlip = (r, c) => {
      if (mat[r][c] === 0) {
        mat[r][c] = 1;
        rs[r]++;
        cs[c]++;
      } else {
        mat[r][c] = 0;
        rs[r]--;
        cs[c]--;
      }
      cc[c] ^= 1;
    };

    let colPtr = 0;
    for (let i = 0; i < R; i++) {
      const cnt = tr[i] === 1 ? 1 : 2;
      for (let k = 0; k < cnt; k++) {
        mSet(i, colPtr);
        colPtr++;
        if (colPtr === C) colPtr = 0;
      }
    }

    const badC = [];
    for (let j = 0; j < C; j++) {
      if (cc[j] !== tc[j]) badC.push(j);
    }

    let rPtr = 0;
    for (let k = 0; k < badC.length; k += 2) {
      const c1 = badC[k];
      const c2 = badC[k + 1];
      let chosen = -1;
      for (let s = 0; s < R; s++) {
        const r = (rPtr + s) % R;
        if (mat[r][c1] !== mat[r][c2]) {
          chosen = r;
          break;
        }
      }
      if (chosen === -1) {
        for (let s = 0; s < R; s++) {
          const r = (rPtr + s) % R;
          if (mat[r][c1] === 0 && mat[r][c2] === 0 && rs[r] <= C - 3) {
            chosen = r;
            break;
          }
          if (mat[r][c1] === 1 && mat[r][c2] === 1 && rs[r] >= 3) {
            chosen = r;
            break;
          }
        }
      }
      if (chosen === -1) chosen = 0;
      mFlip(chosen, c1);
      mFlip(chosen, c2);
      rPtr = (chosen + 1) % R;
    }

    const fixRow = (r) => {
      const want = rs[r] === 0 ? 0 : 1;
      const d = want === 0 ? 1 : -1;
      for (let r2 = 0; r2 < R; r2++) {
        if (r2 === r) continue;
        for (let c1 = 0; c1 < C; c1++) {
          if (mat[r][c1] !== want) continue;
          const dc1a = mat[r2][c1] === 0 ? 1 : -1;
          if (cs[c1] + d + dc1a < 1 || cs[c1] + d + dc1a > R - 1) continue;
          for (let c2 = c1 + 1; c2 < C; c2++) {
            if (mat[r][c2] !== want) continue;
            const dc2a = mat[r2][c2] === 0 ? 1 : -1;
            if (cs[c2] + d + dc2a < 1 || cs[c2] + d + dc2a > R - 1) continue;
            const nr2 = rs[r2] + dc1a + dc2a;
            if (nr2 < 1 || nr2 > C - 1) continue;
            mFlip(r, c1);
            mFlip(r, c2);
            mFlip(r2, c1);
            mFlip(r2, c2);
            return;
          }
        }
      }
    };

    const fixCol = (j) => {
      const want = cs[j] === 0 ? 0 : 1;
      const d = want === 0 ? 1 : -1;
      for (let j2 = 0; j2 < C; j2++) {
        if (j2 === j) continue;
        for (let r1 = 0; r1 < R; r1++) {
          if (mat[r1][j] !== want) continue;
          const dr1a = mat[r1][j2] === 0 ? 1 : -1;
          if (rs[r1] + d + dr1a < 1 || rs[r1] + d + dr1a > C - 1) continue;
          for (let r2 = r1 + 1; r2 < R; r2++) {
            if (mat[r2][j] !== want) continue;
            const dr2a = mat[r2][j2] === 0 ? 1 : -1;
            if (rs[r2] + d + dr2a < 1 || rs[r2] + d + dr2a > C - 1) continue;
            const nc2 = cs[j2] + dr1a + dr2a;
            if (nc2 < 1 || nc2 > R - 1) continue;
            mFlip(r1, j);
            mFlip(r2, j);
            mFlip(r1, j2);
            mFlip(r2, j2);
            return;
          }
        }
      }
    };

    for (let i = 0; i < R; i++) {
      if (rs[i] === 0 || rs[i] === C) fixRow(i);
    }
    for (let j = 0; j < C; j++) {
      if (cs[j] === 0 || cs[j] === R) fixCol(j);
    }
    for (let i = 0; i < R; i++) {
      if (rs[i] === 0 || rs[i] === C) fixRow(i);
    }

    const g = new Array(n);
    if (useT) {
      for (let i = 0; i < n; i++) {
        g[i] = new Uint8Array(m);
        for (let j = 0; j < m; j++) g[i][j] = mat[j][i];
      }
    } else {
      for (let i = 0; i < n; i++) g[i] = mat[i];
    }

    for (let i = 0; i < n; i++) {
      out.push(Array.from(g[i]).join(' '));
    }
  }
}

solve();
console.log(out.join('\n'));
