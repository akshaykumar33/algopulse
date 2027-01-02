const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);
const nextStr = () => input[idx++];

function solve() {
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const grid = new Array(n);
    for (let i = 0; i < n; i++) {
      const s = nextStr();
      const row = new Uint8Array(n);
      for (let j = 0; j < n; j++) row[j] = s.charCodeAt(j) - 48;
      grid[i] = row;
    }
    const faulty = new Array(n);
    for (let i = 0; i < n; i++) faulty[i] = new Uint8Array(n);
    for (let i = 0; i < k; i++) {
      const r = nextInt() - 1;
      const c = nextInt() - 1;
      faulty[r][c] = 1;
    }

    const words = ((n + 1) + 31) >>> 5;
    const rhsWord = n >>> 5;
    const rhsBit = 1 << (n & 31);

    let prev = new Array(n);
    let cur = new Array(n);
    let next = new Array(n);
    for (let c = 0; c < n; c++) {
      prev[c] = new Uint32Array(words);
      cur[c] = new Uint32Array(words);
      next[c] = new Uint32Array(words);
      if (!faulty[0][c]) {
        cur[c][c >>> 5] |= 1 << (c & 31);
      }
    }

    const eqs = [];
    const rhs = [];

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const expr = new Uint32Array(words);
        const cc = cur[c];
        const pc = prev[c];
        for (let w = 0; w < words; w++) expr[w] = cc[w] ^ pc[w];
        if (c > 0) {
          const cl = cur[c - 1];
          for (let w = 0; w < words; w++) expr[w] ^= cl[w];
        }
        if (c + 1 < n) {
          const cr = cur[c + 1];
          for (let w = 0; w < words; w++) expr[w] ^= cr[w];
        }
        if (grid[r][c]) expr[rhsWord] ^= rhsBit;

        if (r + 1 < n) {
          if (faulty[r + 1][c]) {
            eqs.push(expr);
            next[c].fill(0);
          } else {
            const dst = next[c];
            for (let w = 0; w < words; w++) dst[w] = expr[w];
          }
        } else {
          eqs.push(expr);
        }
      }
      const tmp = prev;
      prev = cur;
      cur = next;
      next = tmp;
    }

    const m = eqs.length;
    const pivotRow = new Int32Array(n);
    pivotRow.fill(-1);
    let row = 0;
    let ok = true;

    for (let col = 0; col < n && row < m; col++) {
      const cw = col >>> 5;
      const cb = 1 << (col & 31);
      let sel = -1;
      for (let i = row; i < m; i++) {
        if (eqs[i][cw] & cb) {
          sel = i;
          break;
        }
      }
      if (sel === -1) continue;
      if (sel !== row) {
        const tmp = eqs[row];
        eqs[row] = eqs[sel];
        eqs[sel] = tmp;
      }
      const piv = eqs[row];
      for (let i = row + 1; i < m; i++) {
        const ei = eqs[i];
        if (ei[cw] & cb) {
          for (let w = cw; w < words; w++) ei[w] ^= piv[w];
        }
      }
      pivotRow[col] = row;
      row++;
    }

    for (let i = row; i < m; i++) {
      if (eqs[i][rhsWord] & rhsBit) {
        ok = false;
        break;
      }
    }

    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
