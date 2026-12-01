const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const n = parseInt(tokens[ptr++], 10);
const requests = [];
for (let i = 0; i < n; i++) {
    const c = parseInt(tokens[ptr++], 10);
    const p = parseInt(tokens[ptr++], 10);
    requests.push({ c, p, id: i + 1 });
}

const k = parseInt(tokens[ptr++], 10);
const tables = [];
for (let i = 0; i < k; i++) {
    const r = parseInt(tokens[ptr++], 10);
    tables.push({ r, id: i + 1 });
}

requests.sort((a, b) => b.p - a.p);
tables.sort((a, b) => a.r - b.r);

let totalProfit = 0;
const assignments = [];
const usedTables = new Array(k).fill(false);

for (const req of requests) {
    let bestTableIndex = -1;
    for (let i = 0; i < k; i++) {
        if (!usedTables[i] && tables[i].r >= req.c) {
            if (bestTableIndex === -1 || tables[i].r < tables[bestTableIndex].r) {
                bestTableIndex = i;
            }
        }
    }

    if (bestTableIndex !== -1) {
        usedTables[bestTableIndex] = true;
        totalProfit += req.p;
        assignments.push(`${req.id} ${tables[bestTableIndex].id}`);
    }
}

const out = [];
out.push(`${assignments.length} ${totalProfit}`);
for (const assignment of assignments) {
    out.push(assignment);
}

console.log(out.join('\n'));
