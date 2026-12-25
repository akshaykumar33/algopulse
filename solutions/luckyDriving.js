const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;

function nCrSmall(n, r) {
  if (n < r) return 0;
  let num = 1n;
  let den = 1n;
  const bn = BigInt(n);
  for (let i = 0; i < r; i++) {
    num *= bn - BigInt(i);
    den *= BigInt(i + 1);
  }
  return Number((num / den) % BigInt(MOD));
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readLine();
    const dp = new Int32Array(5 * 9);
    dp[0] = 1;
    let zeros = 0;
    for (let i = 0; i < s.length; i++) {
      const d = s.charCodeAt(i) - 48;
      if (d === 0) zeros++;
      for (let len = 3; len >= 0; len--) {
        const src = len * 9;
        const dst = (len + 1) * 9;
        for (let r = 0; r < 9; r++) {
          const val = dp[src + r];
          if (val === 0) continue;
          const nr = (r + d) % 9;
          let nv = dp[dst + nr] + val;
          if (nv >= MOD) nv -= MOD;
          dp[dst + nr] = nv;
        }
      }
    }
    let ans = 0;
    for (let len = 1; len <= 4; len++) {
      ans += dp[len * 9];
      if (ans >= MOD) ans -= MOD;
    }
    for (let len = 1; len <= 4; len++) {
      ans -= nCrSmall(zeros, len);
      if (ans < 0) ans += MOD;
    }
    print(ans);
  }
}

solve();
printAll();
