'use strict';

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
const len = input.length;
let pos = 0;

function readInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= len) return 0;
  let sign = 1;
  if (input.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res * sign;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const k = readInt();
    const m = readInt();
    const r = new Int32Array(n);
    for (let i = 0; i < n; i++) r[i] = readInt();
    if (m === 1) {
      print(-1);
      continue;
    }
    const cur = new Int32Array(n);
    let best = n + 1;

    function dfs(idx, ops) {
      if (ops >= best) return;
      if (idx === n) {
        best = ops;
        return;
      }
      for (let add = 0; add <= 1; add++) {
        cur[idx] = r[idx] + add;
        if (idx >= k - 1) {
          let mx = cur[idx - k + 1];
          let cnt = 1;
          for (let j = idx - k + 2; j <= idx; j++) {
            const v = cur[j];
            if (v > mx) {
              mx = v;
              cnt = 1;
            } else if (v === mx) {
              cnt++;
            }
          }
          if (cnt >= m) continue;
        }
        dfs(idx + 1, ops + add);
      }
    }

    dfs(0, 0);
    print(best > n ? -1 : best);
  }
}

solve();
printAll();
