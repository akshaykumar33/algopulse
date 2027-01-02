const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < len && buf[pos] > 32) {
    res = res * 10 + (buf[pos++] - 48);
  }
  return res;
}

const MAXC = 100005;
const bit = new Int32Array(MAXC + 2);

function bitAdd(i, v) {
  for (; i <= MAXC; i += i & -i) bit[i] += v;
}

function bitSum(i) {
  let s = 0;
  for (; i > 0; i -= i & -i) s += bit[i];
  return s;
}

function solve() {
  const n = nextInt();
  const hIdx = [];
  const hx1 = [];
  const hx2 = [];
  const hy = [];
  const vIdx = [];
  const vx = [];
  const vy1 = [];
  const vy2 = [];

  for (let i = 0; i < n; i++) {
    let x1 = nextInt();
    let y1 = nextInt();
    let x2 = nextInt();
    let y2 = nextInt();
    if (y1 === y2) {
      if (x1 > x2) {
        const tmp = x1;
        x1 = x2;
        x2 = tmp;
      }
      hIdx.push(i);
      hx1.push(x1);
      hx2.push(x2);
      hy.push(y1);
    } else {
      if (y1 > y2) {
        const tmp = y1;
        y1 = y2;
        y2 = tmp;
      }
      vIdx.push(i);
      vx.push(x1);
      vy1.push(y1);
      vy2.push(y2);
    }
  }

  const ans = new Int32Array(n);
  const hCnt = hIdx.length;
  const vCnt = vIdx.length;

  const hStart = new Int32Array(hCnt);
  const hEnd = new Int32Array(hCnt);
  const vOrder = new Int32Array(vCnt);
  for (let i = 0; i < hCnt; i++) {
    hStart[i] = i;
    hEnd[i] = i;
  }
  for (let i = 0; i < vCnt; i++) vOrder[i] = i;

  hStart.sort((a, b) => hx1[a] - hx1[b]);
  hEnd.sort((a, b) => hx2[a] - hx2[b]);
  vOrder.sort((a, b) => vx[a] - vx[b]);

  let p1 = 0;
  let p2 = 0;
  for (let i = 0; i < vCnt; i++) {
    const vi = vOrder[i];
    const x = vx[vi];
    while (p1 < hCnt && hx1[hStart[p1]] <= x) {
      bitAdd(hy[hStart[p1]], 1);
      p1++;
    }
    while (p2 < hCnt && hx2[hEnd[p2]] < x) {
      bitAdd(hy[hEnd[p2]], -1);
      p2++;
    }
    ans[vIdx[vi]] = bitSum(vy2[vi]) - bitSum(vy1[vi] - 1);
  }
  while (p2 < hCnt) {
    bitAdd(hy[hEnd[p2]], -1);
    p2++;
  }

  const vStart = new Int32Array(vCnt);
  const vEnd = new Int32Array(vCnt);
  const hOrder = new Int32Array(hCnt);
  for (let i = 0; i < vCnt; i++) {
    vStart[i] = i;
    vEnd[i] = i;
  }
  for (let i = 0; i < hCnt; i++) hOrder[i] = i;

  vStart.sort((a, b) => vy1[a] - vy1[b]);
  vEnd.sort((a, b) => vy2[a] - vy2[b]);
  hOrder.sort((a, b) => hy[a] - hy[b]);

  p1 = 0;
  p2 = 0;
  for (let i = 0; i < hCnt; i++) {
    const hi = hOrder[i];
    const y = hy[hi];
    while (p1 < vCnt && vy1[vStart[p1]] <= y) {
      bitAdd(vx[vStart[p1]], 1);
      p1++;
    }
    while (p2 < vCnt && vy2[vEnd[p2]] < y) {
      bitAdd(vx[vEnd[p2]], -1);
      p2++;
    }
    ans[hIdx[hi]] = bitSum(hx2[hi]) - bitSum(hx1[hi] - 1);
  }

  const epMap = new Map();
  const BASE = 100005;
  for (let i = 0; i < hCnt; i++) {
    const road = hIdx[i];
    const y = hy[i];
    epMap.set(hx1[i] * BASE + y, road);
    epMap.set(hx2[i] * BASE + y, road);
  }
  for (let i = 0; i < vCnt; i++) {
    const road = vIdx[i];
    const x = vx[i];
    const r1 = epMap.get(x * BASE + vy1[i]);
    if (r1 !== undefined) {
      ans[road]--;
      ans[r1]--;
    }
    const r2 = epMap.get(x * BASE + vy2[i]);
    if (r2 !== undefined) {
      ans[road]--;
      ans[r2]--;
    }
  }

  let total = 0;
  for (let i = 0; i < n; i++) total += ans[i];
  console.log((total / 2) + '\n' + ans.join(' '));
}

solve();
