const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const INF = 1e18;

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const h = new Array(n);
    for (let i = 0; i < n; i++) h[i] = readIntArray();
    const a = readIntArray();
    const b = readIntArray();

    let r0 = 0;
    let r1 = a[0];
    for (let i = 1; i < n; i++) {
      let nr0 = INF;
      let nr1 = INF;
      const rowPrev = h[i - 1];
      const rowCur = h[i];
      let ok00 = true;
      let ok01 = true;
      let ok10 = true;
      let ok11 = true;
      for (let j = 0; j < n; j++) {
        const diff = rowPrev[j] - rowCur[j];
        if (diff === 0) {
          ok00 = false;
          ok11 = false;
        } else if (diff === 1) {
          ok01 = false;
        } else if (diff === -1) {
          ok10 = false;
        }
      }
      if (ok00 && r0 < nr0) nr0 = r0;
      if (ok10 && r1 < nr0) nr0 = r1;
      if (ok01 && r0 + a[i] < nr1) nr1 = r0 + a[i];
      if (ok11 && r1 + a[i] < nr1) nr1 = r1 + a[i];
      r0 = nr0;
      r1 = nr1;
    }

    let c0 = 0;
    let c1 = b[0];
    for (let j = 1; j < n; j++) {
      let nc0 = INF;
      let nc1 = INF;
      let ok00 = true;
      let ok01 = true;
      let ok10 = true;
      let ok11 = true;
      for (let i = 0; i < n; i++) {
        const diff = h[i][j - 1] - h[i][j];
        if (diff === 0) {
          ok00 = false;
          ok11 = false;
        } else if (diff === 1) {
          ok01 = false;
        } else if (diff === -1) {
          ok10 = false;
        }
      }
      if (ok00 && c0 < nc0) nc0 = c0;
      if (ok10 && c1 < nc0) nc0 = c1;
      if (ok01 && c0 + b[j] < nc1) nc1 = c0 + b[j];
      if (ok11 && c1 + b[j] < nc1) nc1 = c1 + b[j];
      c0 = nc0;
      c1 = nc1;
    }

    const minR = r0 < r1 ? r0 : r1;
    const minC = c0 < c1 ? c0 : c1;
    print(minR >= INF || minC >= INF ? -1 : minR + minC);
  }
}

solve();
printAll();
