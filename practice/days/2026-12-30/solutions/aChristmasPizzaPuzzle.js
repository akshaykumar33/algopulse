const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

function intersects(x1, y1, x2, y2, l, r, b, t) {
  const minX = x1 < x2 ? x1 : x2;
  const maxX = x1 > x2 ? x1 : x2;
  const minY = y1 < y2 ? y1 : y2;
  const maxY = y1 > y2 ? y1 : y2;
  if (maxX < l || minX > r || maxY < b || minY > t) return false;
  if (x1 >= l && x1 <= r && y1 >= b && y1 <= t) return true;
  if (x2 >= l && x2 <= r && y2 >= b && y2 <= t) return true;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const c1 = dx * (b - y1) - dy * (l - x1);
  const c2 = dx * (b - y1) - dy * (r - x1);
  const c3 = dx * (t - y1) - dy * (l - x1);
  const c4 = dx * (t - y1) - dy * (r - x1);
  if (c1 > 0 && c2 > 0 && c3 > 0 && c4 > 0) return false;
  if (c1 < 0 && c2 < 0 && c3 < 0 && c4 < 0) return false;
  return true;
}

function solve() {
  const n = nextInt();
  const m = nextInt();
  const sx1 = new Int32Array(n);
  const sy1 = new Int32Array(n);
  const sx2 = new Int32Array(n);
  const sy2 = new Int32Array(n);
  const B = 25;
  const G = Math.floor(1000 / B) + 1;
  const buckets = new Array(G * G);
  for (let i = 0; i < G * G; i++) buckets[i] = [];
  for (let i = 0; i < n; i++) {
    const x1 = nextInt();
    const y1 = nextInt();
    const x2 = nextInt();
    const y2 = nextInt();
    sx1[i] = x1;
    sy1[i] = y1;
    sx2[i] = x2;
    sy2[i] = y2;
    const minX = x1 < x2 ? x1 : x2;
    const maxX = x1 > x2 ? x1 : x2;
    const minY = y1 < y2 ? y1 : y2;
    const maxY = y1 > y2 ? y1 : y2;
    const bx1 = (minX / B) | 0;
    const bx2 = (maxX / B) | 0;
    const by1 = (minY / B) | 0;
    const by2 = (maxY / B) | 0;
    for (let bx = bx1; bx <= bx2; bx++) {
      const bl = bx * B;
      const br = bl + B;
      for (let by = by1; by <= by2; by++) {
        const bb = by * B;
        const bt = bb + B;
        if (intersects(x1, y1, x2, y2, bl, br, bb, bt)) {
          buckets[bx * G + by].push(i);
        }
      }
    }
  }
  const stamp = new Int32Array(n);
  let last = 0;
  for (let q = 1; q <= m; q++) {
    let x = nextInt();
    let y = nextInt();
    const r = nextInt();
    if (q > 1) {
      x ^= last;
      y ^= last;
    }
    const l = x - r;
    const rr = x + r;
    const b = y - r;
    const t = y + r;
    let bx1 = Math.floor(l / B);
    let bx2 = Math.floor(rr / B);
    let by1 = Math.floor(b / B);
    let by2 = Math.floor(t / B);
    if (bx1 < 0) bx1 = 0;
    if (by1 < 0) by1 = 0;
    if (bx2 >= G) bx2 = G - 1;
    if (by2 >= G) by2 = G - 1;
    let cnt = 0;
    for (let bx = bx1; bx <= bx2; bx++) {
      for (let by = by1; by <= by2; by++) {
        const arr = buckets[bx * G + by];
        for (let k = 0; k < arr.length; k++) {
          const id = arr[k];
          if (stamp[id] === q) continue;
          stamp[id] = q;
          if (intersects(sx1[id], sy1[id], sx2[id], sy2[id], l, rr, b, t)) {
            cnt++;
          }
        }
      }
    }
    last = cnt;
  }
  console.log(last);
}

solve();
