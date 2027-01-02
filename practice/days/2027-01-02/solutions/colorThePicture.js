const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextInt = () => Number(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function check(len, width, a) {
  let total = 0;
  let hasExtra = false;
  for (let i = 0; i < a.length; i++) {
    const c = Math.floor(a[i] / width);
    if (c >= 2) {
      total += c;
      if (c >= 3) hasExtra = true;
    }
  }
  if (total < len) return false;
  if (len % 2 === 1 && !hasExtra) return false;
  return true;
}

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const k = nextInt();
    const a = new Array(k);
    for (let i = 0; i < k; i++) a[i] = nextInt();
    print(check(n, m, a) || check(m, n, a) ? 'Yes' : 'No');
  }
}

solve();
printAll();
