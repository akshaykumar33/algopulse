const fs = require('fs');

function solve() {
    const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
    if (!tokens || tokens.length === 0 || tokens[0] === '') return;
    let ptr = 0;

    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);

    const reds = [];
    for (let i = 0; i < n; i++) {
        reds.push({ x: parseInt(tokens[ptr++], 10), y: parseInt(tokens[ptr++], 10) });
    }

    const blues = [];
    for (let i = 0; i < m; i++) {
        blues.push({ x: parseInt(tokens[ptr++], 10), y: parseInt(tokens[ptr++], 10) });
    }

    if (n !== m) {
        console.log("No");
        return;
    }

    if (n === 1) {
        console.log("Yes");
        return;
    }

    reds.sort((a, b) => a.x - b.x || a.y - b.y);
    blues.sort((a, b) => a.x - b.x || a.y - b.y);

    const distances = new Set();

    for (let i = 0; i < n; i++) {
        const dx = reds[i].x - blues[i].x;
        const dy = reds[i].y - blues[i].y;
        distances.add(`${dx},${dy}`);
    }

    if (distances.size === 1) {
        console.log("Yes");
    } else {
        console.log("No");
    }
}

solve();
