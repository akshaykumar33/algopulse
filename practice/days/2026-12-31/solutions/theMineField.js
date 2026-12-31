const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const MOD = 151109;
const MASK_BITS = 18;
const WAYS_MASK = (1 << MASK_BITS) - 1;

const cache = new Map();

function getData(n) {
  if (cache.has(n)) return cache.get(n);
  const lists = new Array(n + 1);
  const idMaps = new Array(n + 1);
  for (let len = 0; len <= n; len++) {
    const arr = [];
    const lim = 1 << len;
    const mp = new Int32Array(lim);
    mp.fill(-1);
    for (let m = 0; m < lim; m++) {
      if ((m & (m << 1)) === 0) {
        mp[m] = arr.length;
        arr.push(m);
      }
    }
    lists[len] = Int32Array.from(arr);
    idMaps[len] = mp;
  }
  const obj = { lists, idMaps };
  cache.set(n, obj);
  return obj;
}

const output = [];

function solveCase() {
  let M = readInt();
  let N = readInt();
  const raw = new Array(M);
  for (let i = 0; i < M; i++) raw[i] = readStr();

  let grid;
  if (N > M) {
    grid = new Uint8Array(N * M);
    for (let i = 0; i < M; i++) {
      for (let j = 0; j < N; j++) {
        grid[j * M + i] = raw[i].charCodeAt(j) === 46 ? 1 : 0;
      }
    }
    const tmp = M;
    M = N;
    N = tmp;
  } else {
    grid = new Uint8Array(M * N);
    for (let i = 0; i < M; i++) {
      const row = raw[i];
      for (let j = 0; j < N; j++) {
        grid[i * N + j] = row.charCodeAt(j) === 46 ? 1 : 0;
      }
    }
  }

  const { lists, idMaps } = getData(N);
  let maxSz = 0;
  for (let len = 0; len <= N; len++) {
    const s = lists[len].length * lists[N - len].length;
    if (s > maxSz) maxSz = s;
  }
  let dp = new Int32Array(maxSz + 5);
  let ndp = new Int32Array(maxSz + 5);
  dp.fill(-1);
  dp[0] = 1;

  for (let r = 0; r < M; r++) {
    for (let c = 0; c < N; c++) {
      const leftLen = c;
      const rightLen = N - c;
      const nextLeftLen = c + 1;
      const nextRightLen = rightLen - 1;

      const leftList = lists[leftLen];
      const rightList = lists[rightLen];
      const rCnt = rightList.length;
      const nRightList = lists[nextRightLen];
      const nrCnt = nRightList.length;
      const nRightMap = idMaps[nextRightLen];
      const nLeftMap = idMaps[nextLeftLen];

      const nStates = lists[nextLeftLen].length * nrCnt;
      for (let i = 0; i < nStates; i++) ndp[i] = -1;

      const open = grid[r * N + c];
      const prevBit = c > 0 ? (1 << (c - 1)) : 0;
      const curBit = 1 << c;

      for (let li = 0; li < leftList.length; li++) {
        const lm = leftList[li];
        const lCan = open && ((lm & prevBit) === 0);
        const nl0 = nLeftMap[lm];
        const nl1 = lCan ? nLeftMap[lm | curBit] : -1;
        const baseOld = li * rCnt;
        const baseNew0 = nl0 * nrCnt;
        const baseNew1 = nl1 * nrCnt;

        for (let ri = 0; ri < rCnt; ri++) {
          const val = dp[baseOld + ri];
          if (val < 0) continue;
          const rm = rightList[ri];
          const nri = nRightMap[rm >> 1];

          const idx0 = baseNew0 + nri;
          const cur0 = ndp[idx0];
          if (cur0 < 0) {
            ndp[idx0] = val;
          } else {
            const c0 = cur0 >> MASK_BITS;
            const cn = val >> MASK_BITS;
            if (cn > c0) {
              ndp[idx0] = val;
            } else if (cn === c0) {
              let w = (cur0 & WAYS_MASK) + (val & WAYS_MASK);
              if (w >= MOD) w -= MOD;
              ndp[idx0] = (c0 << MASK_BITS) | w;
            }
          }

          if (nl1 >= 0 && (rm & 1) === 0) {
            const c1 = (val >> MASK_BITS) + 1;
            const w1 = val & WAYS_MASK;
            const val1 = (c1 << MASK_BITS) | w1;
            const idx1 = baseNew1 + nri;
            const cur1 = ndp[idx1];
            if (cur1 < 0) {
              ndp[idx1] = val1;
            } else {
              const c0 = cur1 >> MASK_BITS;
              if (c1 > c0) {
                ndp[idx1] = val1;
              } else if (c1 === c0) {
                let w = (cur1 & WAYS_MASK) + w1;
                if (w >= MOD) w -= MOD;
                ndp[idx1] = (c0 << MASK_BITS) | w;
              }
            }
          }
        }
      }

      const tmp = dp;
      dp = ndp;
      ndp = tmp;
    }
  }

  const endCnt = lists[N].length;
  let bestC = 0;
  let bestW = 0;
  for (let i = 0; i < endCnt; i++) {
    const val = dp[i];
    if (val < 0) continue;
    const c = val >> MASK_BITS;
    const w = val & WAYS_MASK;
    if (c > bestC) {
      bestC = c;
      bestW = w;
    } else if (c === bestC) {
      bestW += w;
      if (bestW >= MOD) bestW -= MOD;
    }
  }
  output.push(bestC + ' ' + bestW);
}

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    solveCase();
  }
  console.log(output.join('\n'));
}

solve();
