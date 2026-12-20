const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function maxSub(arr, l, r) {
  let best = 0;
  let cur = 0;
  for (let i = l; i < r; i++) {
    cur += arr[i];
    if (cur < 0) cur = 0;
    if (cur > best) best = cur;
  }
  return best;
}

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const n = Number(input[ptr++]);
  const r = new Int32Array(n);
  for (let i = 0; i < n; i++) r[i] = Number(input[ptr++]);
  let s = Number(input[ptr++]) - 1;
  let e = Number(input[ptr++]) - 1;
  if (s > e) {
    const tmp = s;
    s = e;
    e = tmp;
  }

  let sumA = 0;
  const arcA = new Int32Array(e - s);
  for (let i = s; i < e; i++) {
    arcA[i - s] = r[i];
    sumA += r[i];
  }

  const lenB = n - (e - s);
  let sumB = 0;
  const arcB = new Int32Array(lenB);
  let k = 0;
  for (let i = e; i < n; i++) {
    arcB[k++] = r[i];
    sumB += r[i];
  }
  for (let i = 0; i < s; i++) {
    arcB[k++] = r[i];
    sumB += r[i];
  }

  const bestA = maxSub(arcA, 0, arcA.length);
  const bestB = maxSub(arcB, 0, arcB.length);
  const c1 = sumA + 2 * (sumB - bestB);
  const c2 = sumB + 2 * (sumA - bestA);
  out.push(c1 < c2 ? c1 : c2);
}

console.log(out.join('\n'));
