const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

function charToDigit(code) {
  return code >= 97 ? code - 87 : code - 48;
}

function solve() {
  const T = readInt();
  let ans = 0;
  for (let t = 0; t < T; t++) {
    const s = readLine().trim();
    const plus = s.indexOf('+');
    const eq = s.indexOf('=');
    const a = s.slice(0, plus);
    const b = s.slice(plus + 1, eq);
    const c = s.slice(eq + 1);
    let maxD = 1;
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      if (code === 43 || code === 61) continue;
      const d = charToDigit(code);
      if (d > maxD) maxD = d;
    }
    let ok = false;
    for (let q = maxD + 1; q <= 16; q++) {
      if (parseInt(a, q) + parseInt(b, q) === parseInt(c, q)) {
        ok = true;
        break;
      }
    }
    if (ok) ans++;
  }
  console.log(ans);
}

solve();
