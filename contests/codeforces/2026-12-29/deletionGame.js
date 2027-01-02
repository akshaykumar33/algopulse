const a = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

let k = 0, t = a[k++];
let res = [];

while (t--) {
    let n = a[k++];
    let arr = a.slice(k, k + n);
    k += n;

    let ans = 0;

    for (let i = n - 1; i > 0; i--) {
        let l = 0, r = i - 1;

        while (l <= r) {
            let sum = arr[l] + arr[r];

            if (sum === arr[i]) {
                ans++;
                break;
            }

            if (sum < arr[i]) l++;
            else r--;
        }
    }

    res.push(ans);
}

console.log(res.join('\n'));
