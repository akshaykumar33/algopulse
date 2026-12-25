const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;

function isVowel(ch) {
  return ch === 97 || ch === 101 || ch === 105 || ch === 111 || ch === 117;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const s = readLine();
    let vcnt = 0;
    let prev = -1;
    let ans = 1;
    for (let i = 0; i < n; i++) {
      if (isVowel(s.charCodeAt(i))) {
        if (vcnt > 0 && vcnt % k === 0) {
          ans = (ans * (i - prev)) % MOD;
        }
        prev = i;
        vcnt++;
      }
    }
    print(ans);
  }
}

solve();
printAll();
