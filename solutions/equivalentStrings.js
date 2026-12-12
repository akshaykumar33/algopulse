const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function canonicalize(s) {
  const n = s.length;
  const buf = new Uint8Array(n);
  for (let i = 0; i < n; i++) buf[i] = s.charCodeAt(i);

  let m = n;
  let k = 0;
  while ((m & 1) === 0) {
    m >>= 1;
    k++;
  }

  for (let step = 0; step < k; step++) {
    const len = m << step;
    const dbl = len << 1;
    for (let i = 0; i < n; i += dbl) {
      let swap = false;
      for (let j = 0; j < len; j++) {
        const left = buf[i + j];
        const right = buf[i + len + j];
        if (left !== right) {
          if (right < left) swap = true;
          break;
        }
      }
      if (swap) {
        for (let j = 0; j < len; j++) {
          const tmp = buf[i + j];
          buf[i + j] = buf[i + len + j];
          buf[i + len + j] = tmp;
        }
      }
    }
  }
  return buf;
}

function solve() {
  const a = readStr();
  const b = readStr();
  const n = a.length;
  const ca = canonicalize(a);
  const cb = canonicalize(b);
  for (let i = 0; i < n; i++) {
    if (ca[i] !== cb[i]) {
      print('NO');
      return;
    }
  }
  print('YES');
}

solve();
printAll();
