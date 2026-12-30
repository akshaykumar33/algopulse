const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function upperBound(arr, target) {
  let l = 0;
  let r = arr.length;
  while (l < r) {
    const mid = (l + r) >> 1;
    if (arr[mid] <= target) l = mid + 1;
    else r = mid;
  }
  return l;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const models = new Array(n);
    const allL = new Int32Array(n);
    const allR = new Int32Array(n);

    for (let i = 0; i < n; i++) {
      const parts = readLine().trim().split(/\s+/);
      const name = parts[0];
      const r = parseInt(parts[1], 10);
      const e = parseInt(parts[2], 10);
      const lo = r - e;
      const hi = r + e;
      models[i] = { name, lo, hi };
      allL[i] = lo;
      allR[i] = hi;
    }

    allL.sort();
    allR.sort();
    models.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

    for (let i = 0; i < n; i++) {
      const m = models[i];
      const best = 1 + (n - upperBound(allL, m.hi));
      let worst = 1 + (n - upperBound(allR, m.lo));
      if (m.hi > m.lo) worst--;
      print(`${m.name} ${best} ${worst}`);
    }
  }
}

solve();
printAll();
