const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const B = nextInt();
    const G = nextInt();
    const L = nextInt();

    const bS = new Int32Array(B);
    const bT = new Int32Array(B);
    const bLikes = new Array(B);
    for (let i = 0; i < B; i++) {
      bS[i] = nextInt();
      bT[i] = nextInt();
      const cnt = nextInt();
      const row = new Uint8Array(G);
      for (let j = 0; j < cnt; j++) row[nextInt()] = 1;
      bLikes[i] = row;
    }

    const gS = new Int32Array(G);
    const gT = new Int32Array(G);
    const adjB = new Array(B);
    const adjG = new Array(G);
    for (let i = 0; i < B; i++) adjB[i] = [];
    for (let j = 0; j < G; j++) adjG[j] = [];

    for (let j = 0; j < G; j++) {
      gS[j] = nextInt();
      gT[j] = nextInt();
      const cnt = nextInt();
      for (let k = 0; k < cnt; k++) {
        const b = nextInt();
        if (bLikes[b][j]) {
          adjB[b].push(j);
          adjG[j].push(b);
        }
      }
    }

    const coords = new Int32Array(2 * (B + G) + 2);
    let cp = 0;
    coords[cp++] = 0;
    coords[cp++] = L;
    for (let i = 0; i < B; i++) {
      coords[cp++] = bS[i];
      coords[cp++] = bT[i];
    }
    for (let j = 0; j < G; j++) {
      coords[cp++] = gS[j];
      coords[cp++] = gT[j];
    }
    coords.sort();
    let u = 0;
    for (let i = 0; i < cp; i++) {
      if (u === 0 || coords[i] !== coords[u - 1]) coords[u++] = coords[i];
    }

    const enterB = new Array(u);
    const leaveB = new Array(u);
    const enterG = new Array(u);
    const leaveG = new Array(u);
    for (let i = 0; i < u; i++) {
      enterB[i] = [];
      leaveB[i] = [];
      enterG[i] = [];
      leaveG[i] = [];
    }

    function lowerBound(val) {
      let lo = 0;
      let hi = u - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (coords[mid] < val) lo = mid + 1;
        else hi = mid;
      }
      return lo;
    }

    for (let i = 0; i < B; i++) {
      enterB[lowerBound(bS[i])].push(i);
      leaveB[lowerBound(bT[i])].push(i);
    }
    for (let j = 0; j < G; j++) {
      enterG[lowerBound(gS[j])].push(j);
      leaveG[lowerBound(gT[j])].push(j);
    }

    const actB = new Uint8Array(B);
    const actG = new Uint8Array(G);
    const matchB = new Int32Array(B);
    const matchG = new Int32Array(G);
    matchB.fill(-1);
    matchG.fill(-1);
    const visG = new Int32Array(G);
    const visB = new Int32Array(B);
    let stamp = 0;
    let curMatch = 0;

    function dfsB(b) {
      const nb = adjB[b];
      for (let i = 0; i < nb.length; i++) {
        const g = nb[i];
        if (!actG[g] || visG[g] === stamp) continue;
        visG[g] = stamp;
        if (matchG[g] === -1 || dfsB(matchG[g])) {
          matchB[b] = g;
          matchG[g] = b;
          return true;
        }
      }
      return false;
    }

    function dfsG(g) {
      const nb = adjG[g];
      for (let i = 0; i < nb.length; i++) {
        const b = nb[i];
        if (!actB[b] || visB[b] === stamp) continue;
        visB[b] = stamp;
        if (matchB[b] === -1 || dfsG(matchB[b])) {
          matchG[g] = b;
          matchB[b] = g;
          return true;
        }
      }
      return false;
    }

    const minBG = B < G ? B : G;
    const ans = new Float64Array(minBG + 1);
    const freedB = [];
    const freedG = [];

    for (let t = 0; t < u - 1; t++) {
      freedB.length = 0;
      freedG.length = 0;

      const lb = leaveB[t];
      for (let i = 0; i < lb.length; i++) {
        const b = lb[i];
        actB[b] = 0;
        const g = matchB[b];
        if (g !== -1) {
          matchB[b] = -1;
          matchG[g] = -1;
          curMatch--;
          freedG.push(g);
        }
      }
      const lg = leaveG[t];
      for (let i = 0; i < lg.length; i++) {
        const g = lg[i];
        actG[g] = 0;
        const b = matchG[g];
        if (b !== -1) {
          matchG[g] = -1;
          matchB[b] = -1;
          curMatch--;
          freedB.push(b);
        }
      }

      const eb = enterB[t];
      for (let i = 0; i < eb.length; i++) {
        const b = eb[i];
        actB[b] = 1;
        freedB.push(b);
      }
      const eg = enterG[t];
      for (let i = 0; i < eg.length; i++) {
        const g = eg[i];
        actG[g] = 1;
        freedG.push(g);
      }

      for (let i = 0; i < freedB.length; i++) {
        const b = freedB[i];
        if (actB[b] && matchB[b] === -1) {
          stamp++;
          if (dfsB(b)) curMatch++;
        }
      }
      for (let i = 0; i < freedG.length; i++) {
        const g = freedG[i];
        if (actG[g] && matchG[g] === -1) {
          stamp++;
          if (dfsG(g)) curMatch++;
        }
      }

      ans[curMatch] += coords[t + 1] - coords[t];
    }

    out.push(Array.prototype.join.call(ans, ' '));
  }
}

solve();
console.log(out.join('\n'));
