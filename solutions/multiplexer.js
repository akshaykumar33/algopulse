const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const x = readInt();
    const pos = new Map();
    let maxVal = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (v > maxVal) maxVal = v;
      let list = pos.get(v);
      if (!list) {
        list = [];
        pos.set(v, list);
      }
      list.push(i);
    }
    let ans = 0;
    for (const list of pos.values()) {
      if (list.length > ans) ans = list.length;
    }
    if (x > 1) {
      const limit = Math.floor(maxVal / x);
      for (const [u, pu] of pos.entries()) {
        if (u > limit) continue;
        const pv = pos.get(u * x);
        if (!pv) continue;
        let i = 0;
        let j = 0;
        let cur = 0;
        let best = 0;
        const lu = pu.length;
        const lv = pv.length;
        while (i < lu && j < lv) {
          if (pu[i] < pv[j]) {
            cur += 1;
            if (cur > best) best = cur;
            i++;
          } else {
            cur -= 1;
            if (cur < 0) cur = 0;
            j++;
          }
        }
        if (i < lu) {
          cur += lu - i;
          if (cur > best) best = cur;
        }
        if (lv + best > ans) ans = lv + best;
      }
    }
    print(ans);
  }
}

solve();
printAll();
