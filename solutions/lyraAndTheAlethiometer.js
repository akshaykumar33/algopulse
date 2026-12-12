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

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function strip(s) {
  let i = 0;
  while (i < s.length && s.charCodeAt(i) === 48) i++;
  return i === s.length ? '0' : s.slice(i);
}

function better(a, b) {
  if (a.length !== b.length) return a.length > b.length ? a : b;
  return a > b ? a : b;
}

function solve() {
  const s = next();
  const n = s.length;
  let ans = '0';
  const scan = (rep) => {
    let cur = '';
    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i);
      if (i === rep) {
        cur += '9';
      } else if (c >= 48 && c <= 57) {
        cur += s[i];
      } else {
        if (cur.length > 0) {
          ans = better(ans, strip(cur));
          cur = '';
        }
      }
    }
    if (cur.length > 0) ans = better(ans, strip(cur));
  };
  scan(-1);
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i);
    if (c < 48 || c > 57) scan(i);
  }
  print(ans);
}

solve();
printAll();
