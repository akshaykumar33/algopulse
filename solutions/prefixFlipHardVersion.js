const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

function nextToken() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  const start = pos;
  while (pos < buf.length && buf[pos] > 32) pos++;
  return buf.toString('utf8', start, pos);
}

function solve() {
  if (buf.length === 0) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = nextToken();
    const b = nextToken();
    let l = 0;
    let r = n - 1;
    let rev = false;
    let inv = 0;
    const ops = [];
    for (let i = n - 1; i >= 0; i--) {
      const target = b.charCodeAt(i) - 48;
      const curEnd = ((rev ? a.charCodeAt(l) : a.charCodeAt(r)) - 48) ^ inv;
      if (curEnd === target) {
        if (rev) l++;
        else r--;
      } else {
        const curStart = ((rev ? a.charCodeAt(r) : a.charCodeAt(l)) - 48) ^ inv;
        if (curStart === target) ops.push(1);
        ops.push(i + 1);
        rev = !rev;
        inv ^= 1;
        if (rev) l++;
        else r--;
      }
    }
    if (ops.length === 0) {
      out.push('0');
    } else {
      out.push(ops.length + ' ' + ops.join(' '));
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
