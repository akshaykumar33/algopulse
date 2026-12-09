const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let pos = 0;

  function nextInt() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return null;
    let res = 0;
    while (pos < len && buf.charCodeAt(pos) > 32) {
      res = res * 10 + (buf.charCodeAt(pos) - 48);
      pos++;
    }
    return res;
  }

  const t = nextInt();
  if (t === null) return;
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    nextInt();
    const sx = nextInt();
    const sy = nextInt();
    const ex = nextInt();
    const ey = nextInt();
    const bx = nextInt();
    const by = nextInt();

    let ans = Math.abs(sx - ex) + Math.abs(sy - ey);
    if (sx === ex && sx === bx && ((sy < by && by < ey) || (ey < by && by < sy))) {
      ans += 2;
    } else if (sy === ey && sy === by && ((sx < bx && bx < ex) || (ex < bx && bx < sx))) {
      ans += 2;
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
