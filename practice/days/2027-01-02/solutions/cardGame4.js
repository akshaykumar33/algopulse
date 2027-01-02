const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;

function solve() {
  const MAX = 60;
  const comb = Array.from({ length: MAX + 1 }, () => new Array(MAX + 1).fill(0));
  for (let i = 0; i <= MAX; i++) {
    comb[i][0] = 1;
    for (let j = 1; j <= i; j++) {
      comb[i][j] = (comb[i - 1][j - 1] + comb[i - 1][j]) % MOD;
    }
  }
  const win = new Array(MAX + 1).fill(0);
  const lose = new Array(MAX + 1).fill(0);
  win[2] = 1;
  lose[2] = 0;
  for (let n = 4; n <= MAX; n += 2) {
    win[n] = (comb[n - 1][(n >> 1) - 1] + lose[n - 2]) % MOD;
    lose[n] = (comb[n - 2][(n >> 1) - 2] + win[n - 2]) % MOD;
  }
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    print(win[n] + ' ' + lose[n] + ' 1');
  }
}

solve();
printAll();
