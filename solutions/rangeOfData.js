const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function lowerBound(arr, n, target) {
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const opsW = new Int32Array(m);
    const opsX = new Int32Array(m);
    const opsY = new Int32Array(m);
    const opsZ = new Int32Array(m);
    const raw = new Int32Array(2 * m + 2);
    let rLen = 0;
    raw[rLen++] = 1;
    raw[rLen++] = n + 1;

    for (let i = 0; i < m; i++) {
      const w = nextInt();
      const x = nextInt();
      const y = nextInt();
      const z = nextInt();
      opsW[i] = w;
      opsX[i] = x;
      opsY[i] = y;
      opsZ[i] = z;
      raw[rLen++] = x;
      raw[rLen++] = y + 1;
    }

    raw.sort();
    const pts = new Int32Array(rLen);
    let u = 0;
    for (let i = 0; i < rLen; i++) {
      if (i === 0 || raw[i] !== raw[i - 1]) {
        pts[u++] = raw[i];
      }
    }

    const diff = new Float64Array(u);
    for (let i = 0; i < m; i++) {
      const l = lowerBound(pts, u, opsX[i]);
      const r = lowerBound(pts, u, opsY[i] + 1);
      const d = opsW[i] === 1 ? opsZ[i] : -opsZ[i];
      diff[l] += d;
      diff[r] -= d;
    }

    let delta = 0;
    let minVal = Infinity;
    let maxVal = -Infinity;
    for (let i = 0; i < u - 1; i++) {
      delta += diff[i];
      const lv = pts[i] + delta;
      const rv = pts[i + 1] - 1 + delta;
      if (lv < minVal) minVal = lv;
      if (rv > maxVal) maxVal = rv;
    }

    print(maxVal - minVal);
  }
}

solve();
printAll();
