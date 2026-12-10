const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = nextInt();
  const s = nextInt();
  const kMax = nextInt();
  const cost = new Int32Array(n);
  for (let i = 0; i < n; i++) cost[i] = nextInt();

  const INF = 1e9;
  const pot = new Int32Array(kMax + 1).fill(INF);
  const used = new Int32Array(kMax + 1).fill(INF);
  pot[0] = 0;
  used[0] = 0;

  for (let i = 0; i < n; i++) {
    const c = cost[i];
    for (let k = kMax; k >= 0; k--) {
      let bestP = INF;
      let bestU = INF;

      if (c <= s && pot[k] < INF) {
        if (used[k] + c <= s) {
          bestP = pot[k];
          bestU = used[k] + c;
        } else {
          bestP = pot[k] + 1;
          bestU = c;
        }
      }

      if (k > 0 && pot[k - 1] < INF) {
        const sp = pot[k - 1];
        const su = used[k - 1];
        if (sp < bestP || (sp === bestP && su < bestU)) {
          bestP = sp;
          bestU = su;
        }
      }

      pot[k] = bestP;
      used[k] = bestU;
    }
  }

  let ans = INF;
  for (let k = 0; k <= kMax; k++) {
    if (pot[k] < ans) ans = pot[k];
  }
  print(ans >= INF ? -1 : ans);
}

solve();
printAll();
