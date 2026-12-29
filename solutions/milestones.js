const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let sign = 1;
  if (idx < len && buf[idx] === 45) {
    sign = -1;
    idx++;
  }
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val * sign;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

let seed = 123456789;
function nextRand(n) {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed % n;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const xs = new Int32Array(n);
    const ys = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      xs[i] = readInt();
      ys[i] = readInt();
    }

    if (n <= 2) {
      print(n);
      continue;
    }

    let ans = 2;
    if (n <= 400) {
      for (let i = 0; i < n; i++) {
        const slopes = new Map();
        const xi = xs[i];
        const yi = ys[i];
        let localMax = 0;
        for (let j = i + 1; j < n; j++) {
          let dx = xs[j] - xi;
          let dy = ys[j] - yi;
          if (dx === 0) {
            dy = 1;
          } else if (dy === 0) {
            dx = 1;
          } else {
            const g = gcd(dx < 0 ? -dx : dx, dy < 0 ? -dy : dy);
            dx /= g;
            dy /= g;
            if (dx < 0) {
              dx = -dx;
              dy = -dy;
            }
          }
          const key = (dx + 30001) * 60005 + (dy + 30001);
          const c = (slopes.get(key) || 0) + 1;
          slopes.set(key, c);
          if (c > localMax) localMax = c;
        }
        if (localMax + 1 > ans) ans = localMax + 1;
      }
    } else {
      const trials = 400;
      for (let tr = 0; tr < trials; tr++) {
        const a = nextRand(n);
        let b = nextRand(n - 1);
        if (b >= a) b++;
        const xa = xs[a];
        const ya = ys[a];
        const dx = xs[b] - xa;
        const dy = ys[b] - ya;
        let cnt = 0;
        for (let i = 0; i < n; i++) {
          if ((xs[i] - xa) * dy === (ys[i] - ya) * dx) cnt++;
        }
        if (cnt > ans) ans = cnt;
      }
    }

    print(ans);
  }
}

solve();
printAll();
