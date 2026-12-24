const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const paOdd = [];
    const paEven = [];
    const pbOdd = [];
    const pbEven = [];
    let sumA = 0;
    for (let i = 1; i <= n; i++) {
      sumA += nextInt();
      if (i < n) {
        if (i & 1) paOdd.push(sumA);
        else paEven.push(sumA);
      }
    }
    let sumB = 0;
    for (let i = 1; i <= n; i++) {
      sumB += nextInt();
      if (i < n) {
        if (i & 1) pbOdd.push(sumB);
        else pbEven.push(sumB);
      }
    }
    if (sumA !== sumB) {
      out.push('NO');
      continue;
    }
    paOdd.sort((a, b) => a - b);
    pbOdd.sort((a, b) => a - b);
    paEven.sort((a, b) => a - b);
    pbEven.sort((a, b) => a - b);
    let ok = true;
    for (let i = 0; i < paOdd.length; i++) {
      if (paOdd[i] !== pbOdd[i]) {
        ok = false;
        break;
      }
    }
    if (ok) {
      for (let i = 0; i < paEven.length; i++) {
        if (paEven[i] !== pbEven[i]) {
          ok = false;
          break;
        }
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
}

solve();
console.log(out.join('\n'));
