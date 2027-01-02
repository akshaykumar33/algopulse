const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const out = [];
const MAXN = 300005;
const pref = new Float64Array(MAXN);
let dp = new Float64Array(MAXN);
let ndp = new Float64Array(MAXN);
const dqIdx = new Int32Array(MAXN);
const dqVal = new Float64Array(MAXN);
const B = new Int32Array(205);

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const m = nextInt();
    pref[0] = 0;
    for (let i = 1; i <= n; i++) {
      pref[i] = pref[i - 1] + nextInt();
    }
    for (let i = 0; i < m; i++) B[i] = nextInt();

    const lastLen = B[m - 1];
    const lastCnt = n - lastLen + 1;
    const lastSign = ((m - 1) & 1) === 0 ? 1 : -1;
    for (let s = 0; s < lastCnt; s++) {
      dp[s] = lastSign * (pref[s + lastLen] - pref[s]);
    }

    for (let turn = m - 2; turn >= 0; turn--) {
      const curLen = B[turn];
      const nextLen = B[turn + 1];
      const curCnt = n - curLen + 1;
      const nextCnt = n - nextLen + 1;
      const win = curLen - nextLen - 1;
      const isChef = (turn & 1) === 0;

      let head = 0;
      let tail = 0;
      if (isChef) {
        for (let u = 1; u < nextCnt; u++) {
          const v = dp[u];
          while (tail > head && dqVal[tail - 1] >= v) tail--;
          dqVal[tail] = v;
          dqIdx[tail] = u;
          tail++;
          if (u >= win) {
            const s = u - win;
            if (dqIdx[head] <= s) head++;
            ndp[s] = (pref[s + curLen] - pref[s]) + dqVal[head];
            if (s === curCnt - 1) break;
          }
        }
      } else {
        for (let u = 1; u < nextCnt; u++) {
          const v = dp[u];
          while (tail > head && dqVal[tail - 1] <= v) tail--;
          dqVal[tail] = v;
          dqIdx[tail] = u;
          tail++;
          if (u >= win) {
            const s = u - win;
            if (dqIdx[head] <= s) head++;
            ndp[s] = -(pref[s + curLen] - pref[s]) + dqVal[head];
            if (s === curCnt - 1) break;
          }
        }
      }
      const tmp = dp;
      dp = ndp;
      ndp = tmp;
    }

    let ans = dp[0];
    const firstCnt = n - B[0] + 1;
    for (let s = 1; s < firstCnt; s++) {
      if (dp[s] > ans) ans = dp[s];
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
