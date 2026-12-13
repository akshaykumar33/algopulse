var balancedSplit = function(s, queries) {
  const n = s.length;
  const first = new Array(26).fill(-1), last = new Array(26).fill(-1);
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    if (first[c] < 0) first[c] = i;
    last[c] = i;
  }
  const memo = new Int32Array(26 * 26).fill(-2);
  const calc = (lo, hi) => {
    const cand = [0];
    for (let c = lo; c <= hi; c++) {
      if (first[c] < 0) continue;
      if (first[c] <= n - 2) cand.push(first[c]);
      if (last[c] <= n - 2) cand.push(last[c]);
    }
    let res = -1;
    for (const i of cand) {
      if (res >= 0 && i >= res) continue;
      let cur = 0;
      for (let c = lo; c <= hi; c++) {
        if (first[c] < 0) continue;
        if (first[c] <= i) cur++;
        if (last[c] > i) cur--;
      }
      if (cur === 0) res = i;
    }
    return res;
  };
  const ans = new Array(queries.length);
  for (let j = 0; j < queries.length; j++) {
    const lo = queries[j].charCodeAt(0) - 97, hi = queries[j].charCodeAt(1) - 97;
    const key = lo * 26 + hi;
    if (memo[key] === -2) memo[key] = calc(lo, hi);
    ans[j] = memo[key];
  }
  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  let data = '';
  try { data = fs.readFileSync(0, 'utf-8').trim(); } catch (_) {}
  const out = [];
  for (const line of data.split(/\r?\n/)) {
    if (line.trim()) out.push(JSON.stringify(balancedSplit(...JSON.parse(line))));
  }
  console.log(out.join('\n'));
}

module.exports = balancedSplit;
