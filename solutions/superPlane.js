const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function lowerBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid].t1 < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const byCity = new Map();
    for (let i = 0; i < n; i++) {
      const c1 = parseInt(tokens[ptr++], 10);
      const t1 = parseInt(tokens[ptr++], 10);
      const c2 = parseInt(tokens[ptr++], 10);
      const t2 = parseInt(tokens[ptr++], 10);
      let list = byCity.get(c1);
      if (!list) {
        list = [];
        byCity.set(c1, list);
      }
      list.push({ t1, c2, t2, id: i });
    }
    for (const list of byCity.values()) {
      list.sort((x, y) => x.t1 - y.t1);
    }

    let curC = parseInt(tokens[ptr++], 10);
    let curT = parseInt(tokens[ptr++], 10);
    const endC = parseInt(tokens[ptr++], 10);
    const endT = parseInt(tokens[ptr++], 10);

    const used = new Uint8Array(n);
    let steps = 0;
    let ans = 'No';

    while (true) {
      if (curC === endC && curT <= endT) {
        ans = 'Yes ' + steps;
        break;
      }
      const list = byCity.get(curC);
      if (!list) break;
      const idx = lowerBound(list, curT);
      if (idx >= list.length) break;
      const f = list[idx];
      if (used[f.id]) break;
      used[f.id] = 1;
      curC = f.c2;
      curT = f.t2;
      steps++;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
