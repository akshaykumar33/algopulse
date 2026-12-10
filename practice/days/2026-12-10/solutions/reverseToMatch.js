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

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const a = nextToken();
  const b = nextToken();
  const n = a.length;
  let l = 0;
  while (l < n && a.charCodeAt(l) === b.charCodeAt(l)) l++;
  let r = n - 1;
  while (r >= 0 && a.charCodeAt(r) === b.charCodeAt(r)) r--;

  for (let k = 0; k <= r - l; k++) {
    if (a.charCodeAt(l + k) !== b.charCodeAt(r - k)) {
      print(0);
      return;
    }
  }

  let ans = 1;
  while (l - 1 >= 0 && r + 1 < n && a.charCodeAt(l - 1) === a.charCodeAt(r + 1)) {
    l--;
    r++;
    ans++;
  }
  print(ans);
}

solve();
printAll();
