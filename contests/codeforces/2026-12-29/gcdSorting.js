const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
 let i = 0, t = input[i++];
let res = [];
 const N = 200000;
   let s = new Int32Array(N + 1);
 for (let j = 2; j <= N; j++) {
     if (s[j]) continue;
    for (let k = j; k <= N; k += j) {
         if (!s[k]) s[k] = j;
   }
}
  let div = new Int32Array(64);
function count(a, pos, first) {
       let freq = new Int32Array(a.length + 1);
     for (let j = 0; j < a.length; j++) {
         let x = a[j];
        let len = 1;
            div[0] = 1;
          while (x > 1) {
              let p = s[x];
             for (let k = 0; k < len; k++)
                  div[len + k] = -p * div[k];
             len *= 2;
       while (x % p === 0)
                x /= p;
     }
          let temp = j;
        for (let k = 1; k < len; k++) {
              let d = div[k];
            if (d < 0) {
                 temp -= freq[-d];
                 freq[-d]++;
             } else {
                 temp += freq[d];
                freq[d]++;
            }
       } 

            pos[a[j]] += first ? j - temp : temp;
     }
}
 while (t--) {
      let n = input[i++];
     let a = input.slice(i, i + n);
     i += n;
    let b = input.slice(i, i + n);
       i += n;
      let pos = new Int32Array(n + 1);
        let seen = new Uint8Array(n);
     count(a, pos, true);
       count(b, pos, false);
      let ok = true;
       for (let j = 1; j <= n; j++) {
          if (seen[pos[j]]) {
             ok = false;
             break;
        }
seen[pos[j]] = 1;
    }
res.push(ok ? 'YES' : 'NO');
}

console.log(res.join('\n'));
