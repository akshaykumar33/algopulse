const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let i = 0, t = input[i++];
let res = [];
while (t--) {
    let n = input[i++], m = input[i++];
   let a = input.slice(i, i + n);
      i += n;
      let b = input.slice(i, i + m);
    i += m;
     a.sort((x, y) => y - x);
    b.sort((x, y) => y - x);
     let ans = -Infinity;
    let sum = 0;
     for (let j = 0; j < Math.min(n, m); j++) {
       sum += 2 * (a[j] + b[j]);
        ans = Math.max(ans, sum - Math.min(a[j], b[j]));
       if (j + 1 < n)
            ans = Math.max(ans, sum + a[j + 1]);
         if (j + 1 < m)
            ans = Math.max(ans, sum + b[j + 1]);
    }
   res.push(ans);
}
console.log(res.join('\n'));
