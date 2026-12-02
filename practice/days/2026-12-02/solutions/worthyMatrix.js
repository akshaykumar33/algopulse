const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readInt = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const k = readInt();
    const stride = m + 1;
    const pref = new Float64Array((n + 1) * stride);
    for (let i = 1; i <= n; i++) {
      let rowSum = 0;
      const rowOff = i * stride;
      const prevOff = (i - 1) * stride;
      for (let j = 1; j <= m; j++) {
        rowSum += readInt();
        pref[rowOff + j] = pref[prevOff + j] + rowSum;
      }
    }
    let ans = 0;
    const maxL = n < m ? n : m;
    for (let l = 1; l <= maxL; l++) {
      const target = k * l * l;
      let col = m + 1;
      for (let r = l; r <= n; r++) {
        const rOff = r * stride;
        const tOff = (r - l) * stride;
        while (col - 1 >= l) {
          const c = col - 1;
          const sum = pref[rOff + c] - pref[tOff + c] - pref[rOff + c - l] + pref[tOff + c - l];
          if (sum >= target) col--;
          else break;
        }
        ans += m + 1 - col;
      }
    }
    print(ans);
  }
}

solve();
printAll();
