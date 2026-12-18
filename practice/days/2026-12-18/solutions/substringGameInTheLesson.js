const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);
let idx = 0;
const out = [];

function solve() {
  const s = input[idx++];
  let mn = 200;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    out.push(mn < c ? 'Ann' : 'Mike');
    if (c < mn) mn = c;
  }
}

solve();
console.log(out.join("\n"));
