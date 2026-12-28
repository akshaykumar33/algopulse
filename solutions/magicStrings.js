const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const str = readStr();
    const n = str.length;
    const s = new Uint8Array(n);
    for (let i = 0; i < n; i++) s[i] = str.charCodeAt(i) - 97;

    const dp0 = new Uint16Array(n * n);
    const dp1 = new Uint16Array(n * n);
    for (let l = n - 1; l >= 0; l--) {
      const cl = s[l];
      const row0 = l * n;
      const row1 = (l + 1) * n;
      dp0[row0 + l] = 1;
      dp1[row0 + l] = 1;
      for (let r = l + 1; r < n; r++) {
        const cr = s[r];
        if (cl < cr) {
          dp0[row0 + r] = 2 + (l + 1 <= r - 1 ? dp1[row1 + r - 1] : 0);
          const a = dp1[row1 + r];
          const b = dp1[row0 + r - 1];
          dp1[row0 + r] = a > b ? a : b;
        } else if (cl > cr) {
          const a = dp0[row1 + r];
          const b = dp0[row0 + r - 1];
          dp0[row0 + r] = a > b ? a : b;
          dp1[row0 + r] = 2 + (l + 1 <= r - 1 ? dp0[row1 + r - 1] : 0);
        } else {
          const a0 = dp0[row1 + r];
          const b0 = dp0[row0 + r - 1];
          dp0[row0 + r] = a0 > b0 ? a0 : b0;
          const a1 = dp1[row1 + r];
          const b1 = dp1[row0 + r - 1];
          dp1[row0 + r] = a1 > b1 ? a1 : b1;
        }
      }
    }

    const totalLen = dp0[n - 1];
    const k = totalLen >> 1;
    const prefix = new Uint8Array(k);
    let l = 0;
    let r = n - 1;
    let p = 0;
    let rem = totalLen;

    for (let step = 0; step < k; step++) {
      const dpCur = p === 0 ? dp0 : dp1;
      const dpNxt = p === 0 ? dp1 : dp0;
      const firstPos = new Int32Array(26).fill(-1);
      for (let i = l; i <= r; i++) {
        const c = s[i];
        if (firstPos[c] === -1) firstPos[c] = i;
      }
      for (let c = 0; c < 26; c++) {
        const i = firstPos[c];
        if (i === -1) continue;
        if (dpCur[i * n + r] !== rem) continue;
        let foundJ = -1;
        for (let j = r; j > i; j--) {
          if ((p === 0 ? c < s[j] : c > s[j])) {
            const inner = i + 1 <= j - 1 ? dpNxt[(i + 1) * n + (j - 1)] : 0;
            if (2 + inner === rem) {
              foundJ = j;
              break;
            }
          }
        }
        if (foundJ !== -1) {
          prefix[step] = c;
          l = i + 1;
          r = foundJ - 1;
          p ^= 1;
          rem -= 2;
          break;
        }
      }
    }

    let midChar = -1;
    if ((totalLen & 1) === 1) {
      let best = 26;
      let bestIdx = l;
      for (let i = l; i <= r; i++) {
        if (s[i] < best) {
          best = s[i];
          bestIdx = i;
        }
      }
      midChar = best;
      l = bestIdx + 1;
    }

    const canRight = new Int32Array(k);
    let rr = n - 1;
    for (let step = 0; step < k; step++) {
      const cp = prefix[step];
      const sp = step & 1;
      while (rr >= l && !(sp === 0 ? cp < s[rr] : cp > s[rr])) rr--;
      canRight[step] = rr;
      rr--;
    }

    const suffix = new Uint8Array(k);
    let curL = l;
    for (let step = k - 1; step >= 0; step--) {
      const cp = prefix[step];
      const sp = step & 1;
      const lim = canRight[step];
      let best = 26;
      let bestIdx = curL;
      for (let i = curL; i <= lim; i++) {
        const ci = s[i];
        if ((sp === 0 ? cp < ci : cp > ci) && ci < best) {
          best = ci;
          bestIdx = i;
        }
      }
      suffix[k - 1 - step] = best;
      curL = bestIdx + 1;
    }

    let out = '';
    for (let i = 0; i < k; i++) out += String.fromCharCode(prefix[i] + 97);
    if (midChar !== -1) out += String.fromCharCode(midChar + 97);
    for (let i = 0; i < k; i++) out += String.fromCharCode(suffix[i] + 97);
    print(out);
  }
}

solve();
printAll();
