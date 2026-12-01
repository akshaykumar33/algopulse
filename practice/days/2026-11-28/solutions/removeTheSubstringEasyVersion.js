const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const s = readLine().trim();
  const t = readLine().trim();
  const n = s.length, m = t.length;
  const pre = new Array(m + 1), suf = new Array(m + 1);
  pre[0] = -1;
  for (let i = 0, j = 0; j < m; i++) if (s[i] === t[j]) pre[++j] = i;
  suf[m] = n;
  for (let i = n - 1, j = m - 1; j >= 0; i--) if (s[i] === t[j]) suf[j--] = i;
  let ans = 0;
  for (let j = 0; j <= m; j++) ans = Math.max(ans, suf[j] - pre[j] - 1);
  print(ans);
}

solve();
printAll();
