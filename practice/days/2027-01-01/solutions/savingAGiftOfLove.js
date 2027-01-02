const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextToken() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  const start = idx;
  while (idx < len && data.charCodeAt(idx) > 32) idx++;
  return data.slice(start, idx);
}

function nextInt() {
  return parseInt(nextToken(), 10);
}

function nextBigInt() {
  return BigInt(nextToken());
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    nextBigInt();
    const B = nextInt();
    const dishX = new Int32Array(B);
    const dishY = new Array(B);
    let sumY = 0n;
    for (let i = 0; i < B; i++) {
      dishX[i] = nextInt();
      const y = nextBigInt();
      dishY[i] = y;
      sumY += y;
    }
    const C = nextInt();
    const clanP = new Int32Array(C);
    const clanQ = new Array(C);
    const clanR = new Array(C);
    for (let i = 0; i < C; i++) {
      clanP[i] = nextInt();
      clanQ[i] = nextBigInt();
      clanR[i] = nextBigInt();
    }

    function can(start) {
      let cur = start;
      let bi = 0;
      let ci = 0;
      while (bi < B || ci < C) {
        if (ci === C || (bi < B && dishX[bi] < clanP[ci])) {
          cur -= dishY[bi++];
          if (cur <= 0n) return false;
        } else {
          if (cur >= clanQ[ci]) cur += clanR[ci];
          ci++;
        }
      }
      return cur >= 1n;
    }

    let lo = 1n;
    let hi = sumY + 1n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1n;
      if (can(mid)) hi = mid;
      else lo = mid + 1n;
    }
    out.push(lo.toString());
  }
}

solve();
console.log(out.join('\n'));
