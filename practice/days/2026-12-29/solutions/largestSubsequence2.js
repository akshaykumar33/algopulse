const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const readStr = () => input[idx++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const arr = readStr().split('');
    const pos = [];
    let mx = '';
    for (let i = n - 1; i >= 0; i--) {
      if (arr[i] >= mx) {
        mx = arr[i];
        pos.push(i);
      }
    }
    pos.reverse();
    const m = pos.length;
    const maxChar = arr[pos[0]];
    let cntMax = 0;
    for (let i = 0; i < m; i++) {
      if (arr[pos[i]] === maxChar) cntMax++;
    }
    for (let l = 0, r = m - 1; l < r; l++, r--) {
      const tmp = arr[pos[l]];
      arr[pos[l]] = arr[pos[r]];
      arr[pos[r]] = tmp;
    }
    let ok = true;
    for (let i = 1; i < n; i++) {
      if (arr[i] < arr[i - 1]) {
        ok = false;
        break;
      }
    }
    print(ok ? m - cntMax : -1);
  }
}

solve();
printAll();
