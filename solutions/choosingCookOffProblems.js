const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function can(arr, lo, hi, m, gap) {
  if (hi - lo <= gap) {
    let leftCnt = 0;
    let cur = lo;
    let firstRight = 0;
    while (firstRight < arr.length && arr[firstRight] < lo) firstRight++;
    for (let i = firstRight - 1; i >= 0; i--) {
      if (cur - arr[i] <= gap) {
        leftCnt++;
        cur = arr[i];
      } else {
        break;
      }
    }
    let insideCnt = 0;
    let j = firstRight;
    while (j < arr.length && arr[j] <= hi) {
      insideCnt++;
      j++;
    }
    let rightCnt = 0;
    cur = hi;
    for (let i = j; i < arr.length; i++) {
      if (arr[i] - cur <= gap) {
        rightCnt++;
        cur = arr[i];
      } else {
        break;
      }
    }
    return leftCnt + insideCnt + rightCnt >= m;
  }

  let firstRight = 0;
  while (firstRight < arr.length && arr[firstRight] < lo) firstRight++;
  let endInside = firstRight;
  while (endInside < arr.length && arr[endInside] <= hi) endInside++;

  let cur = lo;
  let need = 0;
  let ptr = firstRight;
  while (hi - cur > gap) {
    let best = -1;
    while (ptr < endInside && arr[ptr] <= cur + gap) {
      best = arr[ptr];
      ptr++;
    }
    if (best === -1) return false;
    cur = best;
    need++;
    if (need > m) return false;
  }

  let leftCnt = 0;
  cur = lo;
  for (let i = firstRight - 1; i >= 0; i--) {
    if (cur - arr[i] <= gap) {
      leftCnt++;
      cur = arr[i];
    } else {
      break;
    }
  }
  let rightCnt = 0;
  cur = hi;
  for (let i = endInside; i < arr.length; i++) {
    if (arr[i] - cur <= gap) {
      rightCnt++;
      cur = arr[i];
    } else {
      break;
    }
  }
  const insideCnt = endInside - firstRight;
  return leftCnt + insideCnt + rightCnt >= m;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const c1 = readInt();
    const c2 = readInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = readInt();
    arr.sort();
    const lo = c1 < c2 ? c1 : c2;
    const hi = c1 < c2 ? c2 : c1;
    let l = 0;
    let r = 1000000;
    while (l < r) {
      const mid = (l + r) >> 1;
      if (can(arr, lo, hi, m, mid)) r = mid;
      else l = mid + 1;
    }
    print(l);
  }
}

solve();
printAll();
