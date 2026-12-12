const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

function nextStr() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const s = nextStr();
    let want = 48;
    const ans = [];
    for (let i = 0; i < n; i += 2) {
      const c1 = s.charCodeAt(i);
      const c2 = s.charCodeAt(i + 1);
      if (c1 !== c2) {
        ans.push(c1 === want ? i + 1 : i + 2);
        want = want === 48 ? 49 : 48;
      }
    }
    print(ans.length);
    if (ans.length > 0) print(ans.join(' '));
  }
}

solve();
printAll();
