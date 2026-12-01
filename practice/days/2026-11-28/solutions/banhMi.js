const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MOD = 1000000007;
  const [n, q] = readIntArray();
  const s = readLine().trim();
  const pref = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + (s.charCodeAt(i) - 48);
  const pw = new Array(n + 1);
  pw[0] = 1;
  for (let i = 1; i <= n; i++) pw[i] = (pw[i - 1] * 2) % MOD;
  const mul = (a, b) => ((((a * (b >>> 16)) % MOD) * 65536) + a * (b & 65535)) % MOD;
  for (let i = 0; i < q; i++) {
    const [l, r] = readIntArray();
    const c = pref[r] - pref[l - 1];
    const z = r - l + 1 - c;
    print(mul((pw[c] - 1 + MOD) % MOD, pw[z]));
  }
}

solve();
printAll();
