const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

const NEG = -1000000000;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const v0 = parseInt(tokens[ptr++], 10);
    let sNo1 = v0 >= 2 ? 1 : NEG;
    let sHas1 = v0 === 1 ? 1 : NEG;
    let skipOk = NEG;
    let skipNeed = v0 === 1 ? 0 : NEG;

    for (let i = 1; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      const prevInS = sNo1 > sHas1 ? sNo1 : sHas1;
      const prevAny = prevInS > (skipOk > skipNeed ? skipOk : skipNeed)
        ? prevInS
        : (skipOk > skipNeed ? skipOk : skipNeed);

      let nsNo1 = NEG;
      let nsHas1 = NEG;
      let nskipOk = NEG;
      let nskipNeed = NEG;

      if (v === 1) {
        const m = sNo1 > (skipOk > skipNeed ? skipOk : skipNeed)
          ? sNo1
          : (skipOk > skipNeed ? skipOk : skipNeed);
        if (m > NEG / 2) nsHas1 = m + 1;
        nskipOk = prevInS;
        nskipNeed = skipOk;
      } else if (v === 2) {
        const m = sNo1 > (skipOk > skipNeed ? skipOk : skipNeed)
          ? sNo1
          : (skipOk > skipNeed ? skipOk : skipNeed);
        if (m > NEG / 2) nsNo1 = m + 1;
        if (sHas1 > NEG / 2) nsHas1 = sHas1 + 1;
        nskipNeed = prevInS;
      } else {
        if (prevAny > NEG / 2) nsNo1 = prevAny + 1;
      }

      sNo1 = nsNo1;
      sHas1 = nsHas1;
      skipOk = nskipOk;
      skipNeed = nskipNeed;
    }

    let ans = sNo1;
    if (sHas1 > ans) ans = sHas1;
    if (skipOk > ans) ans = skipOk;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
