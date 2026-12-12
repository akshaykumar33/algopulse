const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function next() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  if (pos >= len) return '';
  const start = pos;
  while (pos < len && buf.charCodeAt(pos) > 32) pos++;
  return buf.slice(start, pos);
}

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function countOnes(s) {
  let c = 0;
  for (let i = 0; i < s.length; i++) {
    if (s.charCodeAt(i) === 49) c++;
  }
  return c;
}

function trailingOnes(s) {
  let c = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    if (s.charCodeAt(i) === 49) c++;
    else break;
  }
  return c;
}

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const l1 = next();
    const l2 = next();
    const l3 = next();
    const n = nextInt();
    const totalOnes = countOnes(l1) + n * countOnes(l2) + countOnes(l3);
    const t3 = trailingOnes(l3);
    let t = t3;
    if (t3 === l3.length) {
      const t2 = trailingOnes(l2);
      if (t2 < l2.length) {
        t += t2;
      } else {
        t += n * l2.length + trailingOnes(l1);
      }
    }
    print(totalOnes - t + 1);
  }
}

solve();
printAll();
