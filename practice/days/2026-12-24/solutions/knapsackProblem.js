const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

function solve() {
  const n = readInt();
  const ones = [];
  const twos = [];
  let m = 0;
  for (let i = 0; i < n; i++) {
    const w = readInt();
    const c = readInt();
    m += w;
    if (w === 1) ones.push(c);
    else twos.push(c);
  }
  ones.sort((a, b) => b - a);
  twos.sort((a, b) => b - a);
  const ans = new Float64Array(m + 1);
  const oLen = ones.length;
  const tLen = twos.length;

  let cur = 0;
  let i1 = 0;
  let i2 = 0;
  for (let cap = 2; cap <= m; cap += 2) {
    const take2 = i2 < tLen ? twos[i2] : -1;
    let take1 = -1;
    let used1 = 0;
    if (i1 + 1 < oLen) {
      take1 = ones[i1] + ones[i1 + 1];
      used1 = 2;
    } else if (i1 < oLen) {
      take1 = ones[i1];
      used1 = 1;
    }
    if (take2 >= take1) {
      cur += take2;
      i2++;
    } else {
      cur += take1;
      i1 += used1;
    }
    ans[cap] = cur;
  }

  cur = 0;
  i1 = 0;
  i2 = 0;
  if (oLen > 0) {
    cur = ones[0];
    i1 = 1;
  }
  ans[1] = cur;
  for (let cap = 3; cap <= m; cap += 2) {
    const take2 = i2 < tLen ? twos[i2] : -1;
    let take1 = -1;
    let used1 = 0;
    if (i1 + 1 < oLen) {
      take1 = ones[i1] + ones[i1 + 1];
      used1 = 2;
    } else if (i1 < oLen) {
      take1 = ones[i1];
      used1 = 1;
    }
    if (take2 >= take1) {
      cur += take2;
      i2++;
    } else {
      cur += take1;
      i1 += used1;
    }
    ans[cap] = cur;
  }

  const out = new Array(m);
  for (let c = 1; c <= m; c++) out[c - 1] = ans[c];
  console.log(out.join(' '));
}

solve();
