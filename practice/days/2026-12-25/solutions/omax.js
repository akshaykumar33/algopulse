const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  while (inputIndex < input.length) {
    const m = readInt();
    const n = readInt();
    if (m === 0 && n === 0) break;

    const prefRow = [];
    for (let r = 0; r < m; r++) {
      const row = new Float64Array(n + 1);
      for (let c = 0; c < n; c++) {
        row[c + 1] = row[c] + readInt();
      }
      prefRow.push(row);
    }

    const colPref = [];
    for (let c = 0; c <= n; c++) {
      const cp = new Float64Array(m + 1);
      for (let r = 0; r < m; r++) {
        cp[r + 1] = cp[r] + prefRow[r][c];
      }
      colPref.push(cp);
    }

    const size = n * n;
    const curMin = new Float64Array(size);
    const bestMin = new Float64Array(size);
    const fullPref = new Float64Array(n + 1);
    const bestLeft = new Float64Array(n);
    const bestRight = new Float64Array(n);

    let ans = -Infinity;

    for (let r1 = 0; r1 <= m - 3; r1++) {
      bestMin.fill(Infinity);
      curMin.fill(0);
      for (let r2 = r1 + 2; r2 < m; r2++) {
        const innerR = r2 - 1;
        const innerRow = prefRow[innerR];
        for (let c1 = 1; c1 <= n - 2; c1++) {
          const base = c1 * n;
          for (let c2 = c1; c2 <= n - 2; c2++) {
            const val = innerRow[c2 + 1] - innerRow[c1];
            const prev = curMin[base + c2];
            const cur = prev < 0 ? prev + val : val;
            curMin[base + c2] = cur;
            if (cur < bestMin[base + c2]) bestMin[base + c2] = cur;
          }
        }

        for (let c = 0; c <= n; c++) {
          fullPref[c] = colPref[c][r2 + 1] - colPref[c][r1];
        }

        let mn = fullPref[0];
        for (let c1 = 1; c1 <= n - 2; c1++) {
          bestLeft[c1] = mn;
          if (fullPref[c1] < mn) mn = fullPref[c1];
        }

        let mx = fullPref[n];
        for (let c2 = n - 2; c2 >= 1; c2--) {
          bestRight[c2] = mx;
          if (fullPref[c2 + 1] > mx) mx = fullPref[c2 + 1];
        }

        for (let c1 = 1; c1 <= n - 2; c1++) {
          const bl = bestLeft[c1];
          const base = c1 * n;
          for (let c2 = c1; c2 <= n - 2; c2++) {
            const cand = bestRight[c2] - bl - bestMin[base + c2];
            if (cand > ans) ans = cand;
          }
        }
      }
    }

    print(ans);
  }
}

solve();
printAll();
