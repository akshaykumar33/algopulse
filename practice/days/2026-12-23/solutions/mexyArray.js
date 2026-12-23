const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let sign = 1;
  if (idx < len && data.charCodeAt(idx) === 45) {
    sign = -1;
    idx++;
  }
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num * sign;
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const b = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) b[i] = nextInt();

    const a = new Int32Array(n + 1);
    const empty = [];
    let prev = 0;
    let ok = true;

    for (let i = 1; i <= n; i++) {
      const v = b[i];
      if (v === -1) {
        empty.push(i);
      } else {
        if (v < prev || v > i) {
          ok = false;
          break;
        }
        if (v === prev) {
          empty.push(i);
        } else {
          a[i] = prev;
          for (let x = prev + 1; x < v; x++) {
            if (empty.length === 0) {
              ok = false;
              break;
            }
            const pos = empty.pop();
            a[pos] = x;
          }
          if (!ok) break;
          prev = v;
        }
      }
    }

    if (!ok) {
      out.push('-1');
      continue;
    }

    const filler = n + 1;
    for (let i = 0; i < empty.length; i++) {
      a[empty[i]] = filler;
    }
    const row = new Array(n);
    for (let i = 1; i <= n; i++) row[i - 1] = a[i];
    out.push(row.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
