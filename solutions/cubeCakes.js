const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const p = readInt();
    const sa = readStr();
    const sb = readStr();

    const s1 = n + 1;
    const s2 = s1 * s1;
    const pref = new Int32Array(s1 * s1 * s1);

    let pos = 0;
    for (let i = 1; i <= n; i++) {
      const iOff = i * s2;
      const imOff = (i - 1) * s2;
      for (let j = 1; j <= n; j++) {
        const jOff = j * s1;
        const jmOff = (j - 1) * s1;
        for (let k = 1; k <= n; k++) {
          const eq = sa.charCodeAt(pos) === sb.charCodeAt(pos) ? 1 : 0;
          pos++;
          pref[iOff + jOff + k] =
            eq +
            pref[imOff + jOff + k] +
            pref[iOff + jmOff + k] +
            pref[iOff + jOff + k - 1] -
            pref[imOff + jmOff + k] -
            pref[imOff + jOff + k - 1] -
            pref[iOff + jmOff + k - 1] +
            pref[imOff + jmOff + k - 1];
        }
      }
    }

    let found = false;
    for (let sz = n; sz >= 1; sz--) {
      const need = p * sz * sz * sz;
      const limit = n - sz;
      let count = 0;
      for (let i = 0; i <= limit; i++) {
        const i0 = i * s2;
        const i1 = (i + sz) * s2;
        for (let j = 0; j <= limit; j++) {
          const j0 = j * s1;
          const j1 = (j + sz) * s1;
          for (let k = 0; k <= limit; k++) {
            const k1 = k + sz;
            const sum =
              pref[i1 + j1 + k1] -
              pref[i0 + j1 + k1] -
              pref[i1 + j0 + k1] -
              pref[i1 + j1 + k] +
              pref[i0 + j0 + k1] +
              pref[i0 + j1 + k] +
              pref[i1 + j0 + k] -
              pref[i0 + j0 + k];
            if (sum * 100 >= need) count++;
          }
        }
      }
      if (count > 0) {
        print(sz + ' ' + count);
        found = true;
        break;
      }
    }

    if (!found) print(-1);
  }
}

solve();
printAll();
