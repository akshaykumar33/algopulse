const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let i = 0, t = input[i++];
let res = [];
let freq = new Int32Array(1 << 20);
while (t--) {
    let n = input[i++], k = input[i++];
    let a = input.slice(i, i + n);
    i += n;
    let mask = 0;
    for (let bit = 19; bit >= 0; bit--) {
        let curr = mask | (1 << bit);
        let found = false;
        for (let x of a) {
            let val = x & curr;
            freq[val]++;
            if (freq[val] === k) {
                found = true;
                break;
            }
        }
        for (let x of a)
            freq[x & curr] = 0;
        if (found) mask = curr;
    }
    res.push(((1 << 20) - 1) ^ mask);
}
console.log(res.join('\n'));
