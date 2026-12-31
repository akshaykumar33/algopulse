const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readLine().trim();
    const n = s.length;
    const cnt = new Int32Array(26);
    for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;

    const res = new Uint8Array(n);
    let l = 0;
    let r = n - 1;

    for (let c = 0; c < 26; c++) {
      while (cnt[c] >= 2) {
        res[l++] = c;
        res[r--] = c;
        cnt[c] -= 2;
      }
      if (cnt[c] === 1) {
        let distinctAfter = 0;
        let onlyChar = -1;
        for (let d = c + 1; d < 26; d++) {
          if (cnt[d] > 0) {
            distinctAfter++;
            onlyChar = d;
          }
        }
        if (distinctAfter === 0) {
          res[l] = c;
        } else if (distinctAfter === 1) {
          while (cnt[onlyChar] >= 2) {
            res[l++] = onlyChar;
            res[r--] = onlyChar;
            cnt[onlyChar] -= 2;
          }
          if (cnt[onlyChar] === 1) {
            res[l++] = onlyChar;
          }
          res[l] = c;
        } else {
          for (let d = c + 1; d < 26; d++) {
            while (cnt[d] > 0) {
              res[l++] = d;
              cnt[d]--;
            }
          }
          res[r] = c;
        }
        break;
      }
    }

    let ans = '';
    for (let i = 0; i < n; i++) ans += String.fromCharCode(res[i] + 97);
    print(ans);
  }
}

solve();
printAll();
