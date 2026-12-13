const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    if (k === 1) {
      let c0 = 0;
      let c1 = 0;
      for (let i = 0; i < n; i++) {
        const exp0 = (i & 1) === 0 ? '0' : '1';
        if (s[i] !== exp0) c0++;
        else c1++;
      }
      const start = c0 <= c1 ? 0 : 1;
      const ans = c0 <= c1 ? c0 : c1;
      const arr = new Array(n);
      for (let i = 0; i < n; i++) {
        arr[i] = ((i + start) & 1) === 0 ? '0' : '1';
      }
      out.push(String(ans));
      out.push(arr.join(''));
    } else {
      const arr = s.split('');
      let ops = 0;
      let i = 0;
      while (i < n) {
        let j = i;
        while (j < n && arr[j] === arr[i]) j++;
        const len = j - i;
        if (len > k) {
          const flips = Math.floor(len / (k + 1));
          ops += flips;
          const flipChar = arr[i] === '0' ? '1' : '0';
          for (let f = 1; f <= flips; f++) {
            let pos = i + f * (k + 1) - 1;
            if (pos === j - 1) pos--;
            arr[pos] = flipChar;
          }
        }
        i = j;
      }
      out.push(String(ops));
      out.push(arr.join(''));
    }
  }
  console.log(out.join('\n'));
}

solve();
