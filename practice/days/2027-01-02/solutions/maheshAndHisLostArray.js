const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  return val;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = 1 << n;
    const s = new Float64Array(m);
    for (let i = 0; i < m; i++) s[i] = nextInt();
    s.sort();

    const gen = new Float64Array(m);
    let genLen = 1;
    gen[0] = 0;

    const heap = new Float64Array(m + 5);
    let hsz = 0;

    const push = (v) => {
      let i = hsz++;
      heap[i] = v;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heap[p] <= heap[i]) break;
        const tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
        i = p;
      }
    };

    const pop = () => {
      const top = heap[0];
      const last = heap[--hsz];
      if (hsz > 0) {
        heap[0] = last;
        let i = 0;
        while (true) {
          let l = (i << 1) + 1;
          let r = l + 1;
          let sm = i;
          if (l < hsz && heap[l] < heap[sm]) sm = l;
          if (r < hsz && heap[r] < heap[sm]) sm = r;
          if (sm === i) break;
          const tmp = heap[i]; heap[i] = heap[sm]; heap[sm] = tmp;
          i = sm;
        }
      }
      return top;
    };

    const ans = [];
    for (let i = 1; i < m; i++) {
      const v = s[i];
      if (hsz > 0 && heap[0] === v) {
        pop();
        continue;
      }
      ans.push(v);
      if (ans.length === n) break;
      const curLen = genLen;
      for (let j = 0; j < curLen; j++) {
        const ns = gen[j] + v;
        gen[genLen++] = ns;
        if (j > 0) push(ns);
      }
    }
    out.push(ans.join(' '));
  }
}

solve();
console.log(out.join('\n'));
