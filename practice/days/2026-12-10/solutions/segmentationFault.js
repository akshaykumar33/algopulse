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
    const lArr = new Int32Array(n + 1);
    const rArr = new Int32Array(n + 1);
    const diff = new Int32Array(n + 2);
    for (let i = 1; i <= n; i++) {
      const l = nextInt();
      const r = nextInt();
      lArr[i] = l;
      rArr[i] = r;
      diff[l]++;
      diff[r + 1]--;
    }

    const res = [];
    let cur = 0;
    for (let i = 1; i <= n; i++) {
      cur += diff[i];
      if (cur === n - 1 && (i < lArr[i] || i > rArr[i])) {
        res.push(i);
      }
    }
    print(res.length);
    for (let i = 0; i < res.length; i++) {
      print(res[i]);
    }
  }
}

solve();
printAll();
