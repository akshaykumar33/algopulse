const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readToken = () => tokens[idx++];
const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length > 0) console.log(output.join('\n'));
};

function solve() {
  if (tokens.length === 0) return;
  const n = readInt();
  const dp = new Int32Array(676).fill(-1);
  for (let i = 0; i < n; i++) {
    const s = readToken();
    const len = s.length;
    const u = s.charCodeAt(0) - 97;
    const v = s.charCodeAt(len - 1) - 97;
    for (let c = 0; c < 26; c++) {
      const base = c * 26;
      const prev = dp[base + u];
      if (prev !== -1 && prev + len > dp[base + v]) {
        dp[base + v] = prev + len;
      }
    }
    const uv = u * 26 + v;
    if (len > dp[uv]) dp[uv] = len;
  }
  let ans = 0;
  for (let c = 0; c < 26; c++) {
    const val = dp[c * 26 + c];
    if (val > ans) ans = val;
  }
  print(ans);
}

solve();
printAll();
