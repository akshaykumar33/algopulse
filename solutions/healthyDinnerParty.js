const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);
const readStr = () => tokens[idx++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  const wt = new Int32Array(26);
  for (let t = 0; t < T; t++) {
    const k = readInt();
    wt.fill(0);
    for (let i = 0; i < k; i++) wt[i] = readInt();
    const s = readStr();
    const target = readInt();
    const n = s.length;
    const mask = (1n << BigInt(target + 1)) - 1n;
    const dp = new Array(n + 1);
    dp[n] = 1n;
    for (let i = n - 1; i >= 0; i--) {
      const w = wt[s.charCodeAt(i) - 97];
      dp[i] = dp[i + 1] | ((dp[i + 1] << BigInt(w)) & mask);
    }
    if (((dp[0] >> BigInt(target)) & 1n) === 0n) {
      print('IMPOSSIBLE');
      continue;
    }
    const nextPos = new Int32Array((n + 1) * 26);
    nextPos.fill(-1);
    for (let i = n - 1; i >= 0; i--) {
      const base = i * 26;
      const nextBase = (i + 1) * 26;
      for (let c = 0; c < 26; c++) nextPos[base + c] = nextPos[nextBase + c];
      nextPos[base + s.charCodeAt(i) - 97] = i;
    }
    let pos = 0;
    let rem = target;
    const res = [];
    while (rem > 0) {
      const base = pos * 26;
      for (let c = 0; c < k; c++) {
        const np = nextPos[base + c];
        if (np !== -1 && wt[c] <= rem) {
          if (((dp[np + 1] >> BigInt(rem - wt[c])) & 1n) === 1n) {
            res.push(String.fromCharCode(97 + c));
            pos = np + 1;
            rem -= wt[c];
            break;
          }
        }
      }
    }
    print(res.join(''));
  }
}

solve();
printAll();
