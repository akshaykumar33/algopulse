const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let i = 0, t = input[i++];
let res = [];
const mod = 998244353;
function mul(a, b) {
    let high = a >>> 15;
     let low = a & 32767;
   return ((high * b % mod) * 32768 + low * b) % mod;
}
while (t--) {
   let n = input[i++], k = input[i++], m = input[i++];
    let rem = k - n;
      let dp = new Int32Array(rem + 1);
    let ans = 1;
      dp[0] = 1;
    for (let j = 0; j < n; j++) {
          let ways = m - j;
        ans = mul(ans, ways);
         for (let l = 1; l <= rem; l++) {
             dp[l] += mul(dp[l - 1], ways);
             if (dp[l] >= mod)
                dp[l] -= mod;
      }
    }
  res.push(mul(ans, dp[rem]));
}
 console.log(res.join('\n'));
