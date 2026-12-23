const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

function calcWins(a, pos) {
  const n = a.length;
  const val = a[pos];
  let curMax = a[0];
  let wins = 0;
  for (let i = 1; i < n; i++) {
    if (i === pos) {
      if (val > curMax) {
        wins++;
        curMax = val;
      } else {
        return 0;
      }
    } else if (curMax === val) {
      if (a[i] < val) {
        wins++;
      } else {
        break;
      }
    } else {
      if (a[i] > curMax) curMax = a[i];
    }
  }
  return wins;
}

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = nextInt() - 1;
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    const myVal = a[k];
    let firstLarger = -1;
    for (let i = 0; i < n; i++) {
      if (a[i] > myVal) {
        firstLarger = i;
        break;
      }
    }
    let ans = 0;
    const tmp0 = a[0];
    a[0] = myVal;
    a[k] = tmp0;
    ans = Math.max(ans, calcWins(a, 0));
    a[0] = tmp0;
    a[k] = myVal;
    if (firstLarger !== -1 && firstLarger < k) {
      const tmp = a[firstLarger];
      a[firstLarger] = a[k];
      a[k] = tmp;
      ans = Math.max(ans, calcWins(a, firstLarger));
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
