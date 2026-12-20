const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const MAXU = 1000005;
const seen = new Int32Array(MAXU);
const used = new Uint8Array(MAXU);
let stamp = 0;
const out = [];

function lexLess(a, b) {
  const len = a.length < b.length ? a.length : b.length;
  for (let i = 0; i < len; i++) {
    if (a[i] !== b[i]) return a[i] < b[i];
  }
  return a.length < b.length;
}

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const blogs = new Array(n);
    const alive = new Uint8Array(n);
    alive.fill(1);

    for (let i = 0; i < n; i++) {
      const l = nextInt();
      const raw = new Int32Array(l);
      for (let j = 0; j < l; j++) raw[j] = nextInt();
      stamp++;
      const dedup = [];
      for (let j = l - 1; j >= 0; j--) {
        const u = raw[j];
        if (seen[u] !== stamp) {
          seen[u] = stamp;
          dedup.push(u);
        }
      }
      blogs[i] = dedup;
    }

    const ans = [];
    for (let step = 0; step < n; step++) {
      let bestIdx = -1;
      for (let i = 0; i < n; i++) {
        if (!alive[i]) continue;
        const arr = blogs[i];
        let w = 0;
        for (let j = 0; j < arr.length; j++) {
          if (!used[arr[j]]) arr[w++] = arr[j];
        }
        arr.length = w;
        if (bestIdx === -1 || lexLess(arr, blogs[bestIdx])) {
          bestIdx = i;
        }
      }
      alive[bestIdx] = 0;
      const chosen = blogs[bestIdx];
      for (let j = 0; j < chosen.length; j++) {
        const u = chosen[j];
        used[u] = 1;
        ans.push(u);
      }
    }

    for (let j = 0; j < ans.length; j++) used[ans[j]] = 0;
    out.push(ans.join(' '));
  }
}

solve();
console.log(out.join('\n'));
