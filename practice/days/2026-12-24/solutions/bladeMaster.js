const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);
const readBig = () => BigInt(data[idx++]);

const DIRS = [
  [-1, 0, 1, 0],
  [0, -1, 0, 1],
  [-1, 0, 0, 1],
  [0, 1, 1, 0],
  [1, 0, 0, -1],
  [0, -1, -1, 0]
];

function solve() {
  const n = readInt();
  const m = readInt();
  const q = readInt();
  const sx = readInt() - 1;
  const sy = readInt() - 1;
  const p1 = new Int32Array(6);
  const p2 = new Int32Array(6);
  for (let x = 0; x < 6; x++) {
    p1[x] = readInt();
    p2[x] = readInt();
  }

  const nm = n * m;
  const trans = new Array(nm * 6);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      const cell = r * m + c;
      const baseMask = 1n << BigInt(cell);
      for (let x = 0; x < 6; x++) {
        let mask = baseMask;
        const [dr1, dc1, dr2, dc2] = DIRS[x];
        const step1 = p1[x];
        let nr = r + dr1 * step1;
        let nc = c + dc1 * step1;
        while (nr >= 0 && nr < n && nc >= 0 && nc < m) {
          mask ^= 1n << BigInt(nr * m + nc);
          nr += dr1 * step1;
          nc += dc1 * step1;
        }
        const step2 = p2[x];
        nr = r + dr2 * step2;
        nc = c + dc2 * step2;
        while (nr >= 0 && nr < n && nc >= 0 && nc < m) {
          mask ^= 1n << BigInt(nr * m + nc);
          nr += dr2 * step2;
          nc += dc2 * step2;
        }
        trans[cell * 6 + x] = mask;
      }
    }
  }

  const queries = new Array(q);
  let maxT = 0n;
  for (let i = 0; i < q; i++) {
    const t = readBig();
    queries[i] = t;
    if (t > maxT) maxT = t;
  }

  let state = 1n << BigInt(sx * m + sy);
  const seen = new Map();
  const pref = [1n];
  seen.set(state, 0);

  const rowCnt = new Int32Array(n);
  const colCnt = new Int32Array(m);
  let cycleStart = -1;
  let cycleLen = 0;

  let step = 0;
  while (BigInt(step) < maxT) {
    step++;
    for (let i = 0; i < n; i++) rowCnt[i] = 0;
    for (let j = 0; j < m; j++) colCnt[j] = 0;
    let tmp = state;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < m; c++) {
        if ((tmp & 1n) === 1n) {
          rowCnt[r]++;
          colCnt[c]++;
        }
        tmp >>= 1n;
      }
    }
    let nextState = 0n;
    tmp = state;
    for (let r = 0; r < n; r++) {
      const rc = rowCnt[r];
      const base = r * m;
      for (let c = 0; c < m; c++) {
        if ((tmp & 1n) === 1n) {
          const x = (rc + colCnt[c] - 1) % 6;
          nextState ^= trans[(base + c) * 6 + x];
        }
        tmp >>= 1n;
      }
    }
    state = nextState;
    if (seen.has(state)) {
      cycleStart = seen.get(state);
      cycleLen = step - cycleStart;
      break;
    }
    let cnt = 0n;
    tmp = state;
    while (tmp > 0n) {
      tmp &= tmp - 1n;
      cnt++;
    }
    seen.set(state, step);
    pref.push(pref[step - 1] + cnt);
  }

  const out = new Array(q);
  const preSum = cycleStart > 0 ? pref[cycleStart - 1] : 0n;
  const cycleSum = cycleStart >= 0 ? pref[pref.length - 1] - preSum : 0n;
  const lenBig = BigInt(cycleLen);
  const startBig = BigInt(cycleStart);

  for (let i = 0; i < q; i++) {
    const t = queries[i];
    if (t < BigInt(pref.length)) {
      out[i] = pref[Number(t)].toString();
    } else {
      const rem = t - startBig;
      const full = rem / lenBig;
      const off = Number(rem % lenBig);
      const ans = preSum + full * cycleSum + (pref[cycleStart + off] - preSum);
      out[i] = ans.toString();
    }
  }
  console.log(out.join('\n'));
}

solve();
