const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let pos = 0;

  function nextToken() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return null;
    const start = pos;
    while (pos < len && buf.charCodeAt(pos) > 32) pos++;
    return buf.slice(start, pos);
  }

  const tStr = nextToken();
  if (tStr === null) return;
  const t = parseInt(tStr, 10);
  const seen = new Uint8Array(676);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const s = nextToken();
    seen.fill(0);
    let ans = 0;
    for (let i = 0; i + 1 < s.length; i++) {
      const code = (s.charCodeAt(i) - 65) * 26 + (s.charCodeAt(i + 1) - 65);
      if (seen[code] === 0) {
        seen[code] = 1;
        ans++;
      }
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
