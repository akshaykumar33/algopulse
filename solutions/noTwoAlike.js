const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const arr = new Int32Array(n);
    const last = new Int32Array(n + 1).fill(-1);
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      arr[i] = v;
      last[v] = i;
    }

    const seen = new Uint8Array(n + 1);
    let curR = -1;
    let ans = 0;

    for (let i = 0; i < n; i++) {
      const v = arr[i];
      if (last[v] > i && last[v] > curR) {
        curR = last[v];
      }
      if (i <= curR) {
        if (!seen[v]) {
          seen[v] = 1;
          ans++;
        }
        if (i === curR) curR = -1;
      }
    }

    print(ans);
  }
}

solve();
printAll();
