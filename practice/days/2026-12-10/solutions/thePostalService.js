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

function upperBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] <= target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function kthSmallest(arrA, arrB, tq, k) {
  const nA = arrA.length;
  const nB = arrB.length;
  let lo = Math.max(0, k - nB);
  let hi = Math.min(nA, k);
  while (lo <= hi) {
    const i = (lo + hi) >> 1;
    const j = k - i;
    if (i < nA && j > 0 && arrA[i] + tq < arrB[j - 1] - tq) {
      lo = i + 1;
    } else if (i > 0 && j < nB && arrB[j] - tq < arrA[i - 1] + tq) {
      hi = i - 1;
    } else {
      if (i === nA) return arrB[j] - tq;
      if (j === nB) return arrA[i] + tq;
      const va = arrA[i] + tq;
      const vb = arrB[j] - tq;
      return va < vb ? va : vb;
    }
  }
  return 0;
}

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const x = new Float64Array(n);
    for (let i = 0; i < n; i++) x[i] = nextInt();
    const d = new Int32Array(n);
    for (let i = 0; i < n; i++) d[i] = nextInt();

    const arrA = [];
    const arrB = [];
    const prefPlus = new Int32Array(n);
    const prefMinus = new Int32Array(n);
    let cPlus = 0;
    let cMinus = 0;

    for (let i = 0; i < n; i++) {
      prefPlus[i] = cPlus;
      prefMinus[i] = cMinus;
      if (d[i] === 1) {
        cPlus++;
        arrA.push(x[i]);
      } else {
        cMinus++;
        arrB.push(x[i]);
      }
    }

    const col = Array.from({ length: n }, () => []);
    for (let a = 0; a < n; a++) {
      if (d[a] !== 1) continue;
      for (let b = a + 1; b < n; b++) {
        if (d[b] !== 0) continue;
        const dt = x[b] - x[a];
        const l = prefPlus[a] + prefMinus[b];
        col[l].push(dt);
        col[l + 1].push(dt);
      }
    }

    for (let i = 0; i < n; i++) {
      if (col[i].length > 1) col[i].sort((u, v) => u - v);
    }

    const q = nextInt();
    for (let qi = 0; qi < q; qi++) {
      const idx = nextInt();
      const tq = nextInt();
      const p = kthSmallest(arrA, arrB, tq, idx);
      const cnt = upperBound(col[idx], 2 * tq);
      print(p + ' ' + cnt);
    }
  }
}

solve();
printAll();
