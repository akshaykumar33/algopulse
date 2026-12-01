const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();

function parseNums(line) {
  const parts = line.replace(/[\[\]]/g, ' ').trim().split(/[\s,]+/);
  const res = new Int32Array(parts.length);
  for (let i = 0; i < parts.length; i++) res[i] = parseInt(parts[i], 10);
  return res;
}

function solve() {
  if (!raw) return;
  const lines = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  let li = 0;
  const T = parseInt(lines[li++], 10);
  const threeLineMode = lines.length - 1 === 3 * T;
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    let sArr;
    let eArr;
    let pArr;
    if (lines[li].includes('[') || lines[li].includes(',') || threeLineMode) {
      sArr = parseNums(lines[li++]);
      eArr = parseNums(lines[li++]);
      pArr = parseNums(lines[li++]);
    } else {
      li++;
      sArr = parseNums(lines[li++]);
      eArr = parseNums(lines[li++]);
      pArr = parseNums(lines[li++]);
    }
    const n = sArr.length;
    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    idx.sort((a, b) => eArr[a] - eArr[b]);
    const dp = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      const k = idx[i - 1];
      const st = sArr[k];
      let lo = 0;
      let hi = i - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (eArr[idx[mid]] <= st) lo = mid + 1;
        else hi = mid;
      }
      const take = dp[lo] + pArr[k];
      const skip = dp[i - 1];
      dp[i] = take > skip ? take : skip;
    }
    out.push(dp[n]);
  }
  console.log(out.join('\n'));
}

solve();
