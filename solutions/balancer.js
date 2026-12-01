const fs = require('fs');

function solve() {
    const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
    if (!tokens || tokens.length === 0 || tokens[0] === '') return;
    let ptr = 0;

    const n = parseInt(tokens[ptr++], 10);
    const a = new Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
        a[i] = parseInt(tokens[ptr++], 10);
        sum += a[i];
    }

    const target = sum / n;
    let moves = 0;

    for (let i = 0; i < n - 1; i++) {
        if (a[i] !== target) {
            let diff = a[i] - target;
            moves += Math.abs(diff);
            a[i + 1] += diff;
        }
    }

    console.log(moves);
}

solve();
