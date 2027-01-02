const a = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

let i = 0, t = a[i++];
let res = [];

while (t--) {
    let n = a[i++], m = a[i++];
    let x = a[i++], y = a[i++];

    if (x === 1 || y === 1 || x === n || y === m || n * m % 2 === 0)
        res.push('Alice');
    else
        res.push('Bob');
}

console.log(res.join('\n'));
