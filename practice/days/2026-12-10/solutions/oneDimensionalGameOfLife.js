const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextToken() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  const start = ptr;
  while (ptr < len && buf.charCodeAt(ptr) > 32) ptr++;
  return buf.slice(start, ptr);
}

function nextInt() {
  return parseInt(nextToken(), 10);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const s = nextToken();
    const n = s.length;
    if (n <= 2) {
      print(s);
      continue;
    }
    const y = new Uint8Array(n);
    for (let i = 0; i < n; i++) y[i] = s.charCodeAt(i) - 48;

    const x = new Uint8Array(n);
    let cnt = 0;
    let ans = '';
    for (let a = 0; a < 2; a++) {
      for (let b = 0; b < 2; b++) {
        x[0] = a;
        x[1] = b;
        for (let i = 1; i <= n - 2; i++) {
          x[i + 1] = y[i] ^ x[i] ^ x[i - 1];
        }
        if ((x[n - 2] ^ x[n - 1] ^ x[0]) === y[n - 1] && (x[n - 1] ^ x[0] ^ x[1]) === y[0]) {
          cnt++;
          if (cnt === 1) {
            let str = '';
            for (let i = 0; i < n; i++) str += x[i];
            ans = str;
          }
        }
      }
    }

    if (cnt === 0) print('No solution');
    else if (cnt === 1) print(ans);
    else print('Multiple solutions');
  }
}

solve();
printAll();
