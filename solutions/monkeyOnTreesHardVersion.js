const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, k] = readIntArray();
    const v = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const [x, h] = readIntArray();
      v[i] = x + h;
    }

    const s = v[0];
    const e = v[n - 1];
    if (e <= s) {
      print(0);
      continue;
    }

    const d = e - s;
    if (d === 1) {
      print(1);
      continue;
    }

    const need = d - 1;
    if (need > n - 2) {
      print(-1);
      continue;
    }

    const cnt = new Int32Array(d);
    for (let i = 1; i < n - 1; i++) {
      const c = v[i] - s;
      if (c >= 1 && c <= need) {
        if (c === 1) {
          cnt[1]++;
        } else if (cnt[c - 1] > 0) {
          cnt[c - 1]--;
          cnt[c]++;
        }
        if (cnt[need] > k) break;
      }
    }

    print(cnt[need] > k ? d : -1);
  }
}

solve();
printAll();
