const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function isBad(m1, b1, m2, b2, m3, b3) {
  return (b2 - b1) * (m2 - m3) >= (b3 - b2) * (m1 - m2);
}

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    a.sort();

    let prev = new Float64Array(n);
    let cur = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      prev[i] = (n - i) * a[i];
    }

    const hm = new Float64Array(n);
    const hb = new Float64Array(n);

    for (let j = 2; j <= k; j++) {
      let top = 0;
      for (let i = j - 1; i < n; i++) {
        const p = i - 1;
        const m = -a[p];
        const b = prev[p];
        if (top > 0 && hm[top - 1] === m) {
          if (b < hb[top - 1]) {
            top--;
            while (top >= 2 && isBad(hm[top - 2], hb[top - 2], hm[top - 1], hb[top - 1], m, b)) {
              top--;
            }
            hm[top] = m;
            hb[top] = b;
            top++;
          }
        } else {
          while (top >= 2 && isBad(hm[top - 2], hb[top - 2], hm[top - 1], hb[top - 1], m, b)) {
            top--;
          }
          hm[top] = m;
          hb[top] = b;
          top++;
        }

        const x = n - i;
        while (top >= 2 && hm[top - 2] * x + hb[top - 2] <= hm[top - 1] * x + hb[top - 1]) {
          top--;
        }
        cur[i] = (n - i) * a[i] + hm[top - 1] * x + hb[top - 1];
      }
      const tmp = prev;
      prev = cur;
      cur = tmp;
    }

    let ans = prev[k - 1];
    for (let i = k; i < n; i++) {
      if (prev[i] < ans) ans = prev[i];
    }
    print(ans);
  }
}

solve();
printAll();
