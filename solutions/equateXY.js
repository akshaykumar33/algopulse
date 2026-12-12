const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const x = nextInt();
    const y = nextInt();
    const z = nextInt();
    const c = nextInt();
    if (x === y) {
      print(0);
      continue;
    }
    let ans = 2 * c;
    const lo = x < y ? x : y;
    const hi = x > y ? x : y;
    if (hi % lo === 0) {
      const q = hi / lo;
      for (let d = 1; d * d <= q; d++) {
        if (q % d === 0) {
          const v1 = lo * d;
          const cost1 = c + (z >= v1 ? z - v1 : v1 - z);
          if (cost1 < ans) ans = cost1;
          const v2 = lo * (q / d);
          const cost2 = c + (z >= v2 ? z - v2 : v2 - z);
          if (cost2 < ans) ans = cost2;
        }
      }
    }
    print(ans);
  }
}

solve();
printAll();
