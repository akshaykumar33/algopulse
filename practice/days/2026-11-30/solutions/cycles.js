const fs = require('fs');

function solve() {
    const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
    if (!tokens || tokens.length === 0 || tokens[0] === '') return;
    let ptr = 0;
    let k = parseInt(tokens[ptr++], 10);

    let n = 0;
    while (true) {
        let maxCyclesWithN = (n * (n - 1) * (n - 2)) / 6;
        if (maxCyclesWithN > k) {
            break;
        }
        n++;
    }
    n--;
    
    const adj = Array(n).fill(0).map(() => Array(n).fill(0));

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            adj[i][j] = 1;
            adj[j][i] = 1;
        }
    }

    let currentCycles = (n * (n - 1) * (n - 2)) / 6;

    while (currentCycles > k) {
        let best_i = -1;
        let best_j = -1;
        let max_removed = 0;

        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                if (adj[i][j] === 1) {
                    let removed_cycles = 0;
                    for (let l = 0; l < n; l++) {
                        if (l !== i && l !== j && adj[i][l] === 1 && adj[j][l] === 1) {
                            removed_cycles++;
                        }
                    }
                    if (removed_cycles > max_removed) {
                        max_removed = removed_cycles;
                        best_i = i;
                        best_j = j;
                    }
                }
            }
        }

        if (best_i === -1) break; // Should not happen if currentCycles > k

        adj[best_i][best_j] = 0;
        adj[best_j][best_i] = 0;
        currentCycles -= max_removed;
    }

    const out = [];
    out.push(n);
    for (let i = 0; i < n; i++) {
        out.push(adj[i].join(''));
    }
    console.log(out.join('\n'));
}

solve();
