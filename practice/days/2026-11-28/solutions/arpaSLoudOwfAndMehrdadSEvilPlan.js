const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;
const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  const p = readIntArray().map((v) => v - 1);
  const seen = new Uint8Array(n);
  for (const v of p) {
    if (seen[v]) { print(-1); return; }
    seen[v] = 1;
  }
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const vis = new Uint8Array(n);
  let ans = 1;
  for (let i = 0; i < n; i++) {
    if (vis[i]) continue;
    let len = 0, j = i;
    while (!vis[j]) { vis[j] = 1; j = p[j]; len++; }
    if (len % 2 === 0) len /= 2;
    ans = ans / gcd(ans, len) * len;
  }
  print(ans);
}

solve();
printAll();
