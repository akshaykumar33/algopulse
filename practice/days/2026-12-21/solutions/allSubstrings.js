const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const s = input[ptr++];
    const r = input[ptr++];
    const cntS = new Int32Array(26);
    const cntR = new Int32Array(26);
    for (let i = 0; i < s.length; i++) cntS[s.charCodeAt(i) - 97]++;
    for (let i = 0; i < r.length; i++) cntR[r.charCodeAt(i) - 97]++;
    let ok = true;
    for (let c = 0; c < 26; c++) {
      if (cntR[c] < cntS[c]) {
        ok = false;
        break;
      }
      cntR[c] -= cntS[c];
    }
    if (!ok) {
      out.push('Impossible');
      continue;
    }
    const first = s.charCodeAt(0) - 97;
    let putBefore = false;
    for (let i = 1; i < s.length; i++) {
      const ch = s.charCodeAt(i) - 97;
      if (ch !== first) {
        if (ch < first) putBefore = true;
        break;
      }
    }
    let res = '';
    for (let c = 0; c < first; c++) {
      if (cntR[c] > 0) res += String.fromCharCode(97 + c).repeat(cntR[c]);
    }
    if (putBefore) {
      res += s;
      if (cntR[first] > 0) res += String.fromCharCode(97 + first).repeat(cntR[first]);
    } else {
      if (cntR[first] > 0) res += String.fromCharCode(97 + first).repeat(cntR[first]);
      res += s;
    }
    for (let c = first + 1; c < 26; c++) {
      if (cntR[c] > 0) res += String.fromCharCode(97 + c).repeat(cntR[c]);
    }
    out.push(res);
  }
  console.log(out.join('\n'));
}

solve();
