'use strict';

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;

function readInt() {
  const n = input.length;
  while (pos < n && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= n) return 0;
  let sign = 1;
  if (input.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < n) {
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
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = readInt();
    const dp = new Float64Array(n + 1);
    dp[0] = 0;
    dp[1] = arr[0];
    dp[2] = Math.min(dp[1] + arr[1], Math.abs(arr[0] - arr[1]));
    for (let i = 3; i <= n; i++) {
      const opt1 = dp[i - 1] + arr[i - 1];
      const opt2 = dp[i - 3] + arr[i - 3] + Math.abs(arr[i - 2] - arr[i - 1]);
      dp[i] = opt1 < opt2 ? opt1 : opt2;
    }
    print(dp[n]);
  }
}

solve();
printAll();
