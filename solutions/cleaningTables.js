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
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const c = new Int32Array(m);
    for (let i = 0; i < m; i++) c[i] = nextInt();

    const tables = [];
    const seated = new Uint8Array(405);
    let cleans = 0;

    for (let i = 0; i < m; i++) {
      const cust = c[i];
      if (seated[cust]) continue;
      cleans++;
      if (tables.length < n) {
        tables.push(cust);
        seated[cust] = 1;
      } else {
        let evictIdx = 0;
        let farthest = -1;
        for (let j = 0; j < tables.length; j++) {
          const cur = tables[j];
          let nxt = m + 1;
          for (let k = i + 1; k < m; k++) {
            if (c[k] === cur) {
              nxt = k;
              break;
            }
          }
          if (nxt > farthest) {
            farthest = nxt;
            evictIdx = j;
          }
        }
        seated[tables[evictIdx]] = 0;
        tables[evictIdx] = cust;
        seated[cust] = 1;
      }
    }

    print(cleans);
  }
}

solve();
printAll();
