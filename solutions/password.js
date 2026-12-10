const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  const n = s.length;
  if (n < 3) {
    console.log('Just a legend');
    return;
  }

  const pi = new Int32Array(n);
  for (let i = 1; i < n; i++) {
    let j = pi[i - 1];
    const ci = s.charCodeAt(i);
    while (j > 0 && ci !== s.charCodeAt(j)) j = pi[j - 1];
    if (ci === s.charCodeAt(j)) j++;
    pi[i] = j;
  }

  const l1 = pi[n - 1];
  if (l1 === 0) {
    console.log('Just a legend');
    return;
  }

  for (let i = 1; i < n - 1; i++) {
    if (pi[i] === l1) {
      console.log(s.slice(0, l1));
      return;
    }
  }

  const l2 = pi[l1 - 1];
  if (l2 > 0) {
    console.log(s.slice(0, l2));
  } else {
    console.log('Just a legend');
  }
}

solve();
