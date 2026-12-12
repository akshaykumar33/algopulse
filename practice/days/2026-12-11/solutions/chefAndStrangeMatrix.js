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
  const n = nextInt();
  const m = nextInt();
  const p = nextInt();
  const head = new Int32Array(n + 1).fill(-1);
  const col = new Int32Array(p);
  const nxt = new Int32Array(p);
  const deg = new Int32Array(n + 1);
  for (let e = 0; e < p; e++) {
    const r = nextInt();
    const c = nextInt();
    col[e] = c;
    nxt[e] = head[r];
    head[r] = e;
    deg[r]++;
  }
  for (let r = 1; r <= n; r++) {
    const d = deg[r];
    if (d === 0) {
      print(m - 1);
      continue;
    }
    const arr = new Int32Array(d);
    let idx = 0;
    for (let e = head[r]; e !== -1; e = nxt[e]) {
      arr[idx++] = col[e];
    }
    arr.sort();
    const uCol = [];
    const uCnt = [];
    let i = 0;
    while (i < d) {
      let j = i + 1;
      while (j < d && arr[j] === arr[i]) j++;
      uCol.push(arr[i]);
      uCnt.push(j - i);
      i = j;
    }
    let ok = true;
    const uLen = uCol.length;
    for (let k = 0; k < uLen; k++) {
      const c = uCol[k];
      if (c < m) {
        const nextCnt = (k + 1 < uLen && uCol[k + 1] === c + 1) ? uCnt[k + 1] : 0;
        if (uCnt[k] > nextCnt + 1) {
          ok = false;
          break;
        }
      }
    }
    if (!ok) {
      print(-1);
    } else {
      const cnt1 = uCol[0] === 1 ? uCnt[0] : 0;
      const cntM = uCol[uLen - 1] === m ? uCnt[uLen - 1] : 0;
      print(m - 1 + cntM - cnt1);
    }
  }
}

solve();
printAll();
