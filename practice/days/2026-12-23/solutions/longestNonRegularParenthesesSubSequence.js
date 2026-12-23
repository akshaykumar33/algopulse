const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function isRegular(s) {
  let bal = 0;
  for (let i = 0; i < s.length; i++) {
    if (s.charCodeAt(i) === 40) bal++;
    else bal--;
    if (bal < 0) return false;
  }
  return bal === 0;
}

function solve() {
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const s = tokens[ptr++];
    const k = parseInt(tokens[ptr++], 10);
    if (!isRegular(s)) {
      out.push(k === 1 ? s : '-1');
      continue;
    }
    const n = s.length;
    const runStart = [];
    const runChar = [];
    for (let i = 0; i < n; ) {
      const ch = s.charCodeAt(i);
      runStart.push(i);
      runChar.push(ch);
      while (i < n && s.charCodeAt(i) === ch) i++;
    }
    const m = runStart.length;
    if (k > m) {
      out.push('-1');
      continue;
    }
    const delOrder = [];
    for (let i = 0; i < m; i++) {
      if (runChar[i] === 41) delOrder.push(runStart[i]);
    }
    for (let i = m - 1; i >= 0; i--) {
      if (runChar[i] === 40) delOrder.push(runStart[i]);
    }
    const pos = delOrder[k - 1];
    out.push(s.slice(0, pos) + s.slice(pos + 1));
  }
  console.log(out.join('\n'));
}

solve();
