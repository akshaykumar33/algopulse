const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;

function solve() {
  const r = nextInt();
  const g = nextInt();
  const tot = r + g;
  let h = 0;
  while (((h + 1) * (h + 2)) >> 1 <= tot) h++;

  const s = (h * (h + 1)) >> 1;
  const maxR = r < s ? r : s;
  const dp = new Int32Array(maxR + 1);
  dp[0] = 1;

  for (let k = 1; k <= h; k++) {
    const lim = (k * (k + 1)) >> 1;
    const upper = lim < maxR ? lim : maxR;
    for (let x = upper; x >= k; x--) {
      let v = dp[x] + dp[x - k];
      if (v >= MOD) v -= MOD;
      dp[x] = v;
    }
  }

  let ans = 0;
  const lo = s - g > 0 ? s - g : 0;
  for (let x = lo; x <= maxR; x++) {
    ans += dp[x];
    if (ans >= MOD) ans -= MOD;
  }
  print(ans);
}

solve();
printAll();
