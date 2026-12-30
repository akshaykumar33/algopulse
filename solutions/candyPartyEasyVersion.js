const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      sum += v;
    }
    if (sum % n !== 0) {
      print('No');
      continue;
    }
    const avg = sum / n;
    const bal = new Int32Array(32);
    let ok = true;
    for (let i = 0; i < n; i++) {
      const diff = avg - a[i];
      if (diff === 0) continue;
      let absD = diff > 0 ? diff : -diff;
      let v = 0;
      while (absD % 2 === 0) {
        absD /= 2;
        v++;
      }
      let m = absD + 1;
      let k = 0;
      while (m % 2 === 0) {
        m /= 2;
        k++;
      }
      if (m !== 1) {
        ok = false;
        break;
      }
      const u = v + k;
      if (diff > 0) {
        bal[u]--;
        bal[v]++;
      } else {
        bal[u]++;
        bal[v]--;
      }
    }
    if (ok) {
      for (let i = 0; i < 32; i++) {
        if (bal[i] !== 0) {
          ok = false;
          break;
        }
      }
    }
    print(ok ? 'Yes' : 'No');
  }
}

solve();
printAll();
