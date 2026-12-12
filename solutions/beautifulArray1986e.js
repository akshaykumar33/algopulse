const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const k = readInt();
    const groups = new Map();
    for (let i = 0; i < n; i++) {
      const v = readInt();
      const r = v % k;
      let arr = groups.get(r);
      if (arr === undefined) {
        arr = [v];
        groups.set(r, arr);
      } else {
        arr.push(v);
      }
    }
    let oddCnt = 0;
    let ans = 0;
    let bad = false;
    for (const arr of groups.values()) {
      const m = arr.length;
      if ((m & 1) === 1) {
        oddCnt++;
        if (oddCnt > 1 || (n & 1) === 0) {
          bad = true;
          break;
        }
        if (m === 1) continue;
        arr.sort((x, y) => x - y);
        const pref = new Float64Array(m);
        for (let i = 0; i < m - 1; i += 2) {
          pref[i + 2] = pref[i] + (arr[i + 1] - arr[i]) / k;
        }
        let best = pref[m - 1];
        let suf = 0;
        for (let i = m - 3; i >= 0; i -= 2) {
          suf += (arr[i + 2] - arr[i + 1]) / k;
          const cur = pref[i] + suf;
          if (cur < best) best = cur;
        }
        ans += best;
      } else {
        arr.sort((x, y) => x - y);
        for (let i = 0; i < m; i += 2) {
          ans += (arr[i + 1] - arr[i]) / k;
        }
      }
    }
    print(bad ? -1 : ans);
  }
}

solve();
printAll();
