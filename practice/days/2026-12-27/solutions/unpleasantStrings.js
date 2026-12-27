const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const [n, k] = readIntArray();
  const s = readLine().trim();
  const nxt = new Int32Array((n + 1) * k);
  const dp = new Int32Array(n + 1);
  const last = new Int32Array(k);
  last.fill(n);

  for (let c = 0; c < k; c++) nxt[n * k + c] = n;
  dp[n] = 1;

  for (let i = n - 1; i >= 0; i--) {
    last[s.charCodeAt(i) - 97] = i;
    const base = i * k;
    let best = 1e9;
    let miss = false;
    for (let c = 0; c < k; c++) {
      const p = last[c];
      nxt[base + c] = p;
      if (p === n) {
        miss = true;
      } else {
        const cand = dp[p + 1] + 1;
        if (cand < best) best = cand;
      }
    }
    dp[i] = miss ? 1 : best;
  }

  const q = readInt();
  for (let qi = 0; qi < q; qi++) {
    const t = readLine().trim();
    let pos = 0;
    let ok = true;
    for (let j = 0; j < t.length; j++) {
      if (pos >= n) {
        ok = false;
        break;
      }
      const np = nxt[pos * k + (t.charCodeAt(j) - 97)];
      if (np === n) {
        ok = false;
        break;
      }
      pos = np + 1;
    }
    print(ok ? dp[pos] : 0);
  }
}

solve();
printAll();
