const fs = require('fs');

function solve() {
    const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
    if (!tokens || tokens.length === 0 || tokens[0] === '') return;
    let ptr = 0;

    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);

    const days = new Array(n + 2).fill(0);

    for (let i = 0; i < m; i++) {
        const l = parseInt(tokens[ptr++], 10);
        const r = parseInt(tokens[ptr++], 10);
        days[l]++;
        days[r + 1]--;
    }

    const currentTrainings = new Array(n + 1).fill(0);
    currentTrainings[0] = 0; // Not used, just to align indices
    let activeTrainings = 0;
    for (let i = 1; i <= n; i++) {
        activeTrainings += days[i];
        currentTrainings[i] = activeTrainings;
    }

    let ans = 0;
    for (let i = 1; i <= n; i++) {
        if (currentTrainings[i] === 1) {
            ans++;
        }
    }

    const out = [];
    out.push(ans);
    console.log(out.join('\n'));
}

solve();
