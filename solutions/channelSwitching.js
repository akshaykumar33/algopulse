const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const f = new Int32Array(n);
    const c = new Int32Array(m);
    for (let i = 0; i < n; i++) f[i] = nextInt();
    for (let i = 0; i < m; i++) c[i] = nextInt();

    let i = 0;
    let j = 0;
    let cur = 1;
    let ans = 0;
    while (i < n || j < m) {
      if (j === m || (i < n && f[i] < c[j])) {
        if (cur === 2) {
          ans++;
          cur = 1;
        }
        i++;
      } else {
        if (cur === 1) {
          ans++;
          cur = 2;
        }
        j++;
      }
    }
    print(ans);
  }
}

solve();
printAll();
