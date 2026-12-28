const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const pairings = [];
function genPairings(used, opp) {
  let first = -1;
  for (let i = 1; i <= 6; i++) {
    if (!used[i]) {
      first = i;
      break;
    }
  }
  if (first === -1) {
    pairings.push(opp.slice());
    return;
  }
  used[first] = 1;
  for (let j = first + 1; j <= 6; j++) {
    if (!used[j]) {
      used[j] = 1;
      opp[first] = j;
      opp[j] = first;
      genPairings(used, opp);
      used[j] = 0;
    }
  }
  used[first] = 0;
}
genPairings(new Int32Array(7), new Int32Array(7));

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let bad = false;
    const adj = Array.from({ length: 7 }, () => new Uint8Array(7));
    for (let i = 0; i < n - 1; i++) {
      if (a[i] === a[i + 1]) {
        bad = true;
        break;
      }
      adj[a[i]][a[i + 1]] = 1;
      adj[a[i + 1]][a[i]] = 1;
    }
    if (bad) {
      print(-1);
      continue;
    }
    let found = null;
    for (let p = 0; p < pairings.length; p++) {
      const opp = pairings[p];
      let ok = true;
      for (let i = 1; i <= 6; i++) {
        if (adj[i][opp[i]]) {
          ok = false;
          break;
        }
      }
      if (ok) {
        found = opp;
        break;
      }
    }
    if (found === null) {
      print(-1);
    } else {
      print(`${found[1]} ${found[2]} ${found[3]} ${found[4]} ${found[5]} ${found[6]}`);
    }
  }
}

solve();
printAll();
