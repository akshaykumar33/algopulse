'use strict';

const fs = require('fs');

function msbBig(x) {
    let b = -1;
    let v = x;
    while (v > 0n) {
        v >>= 1n;
        b++;
    }
    return b;
}

function solve() {
    const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
    if (tokens.length === 0 || tokens[0] === '') return;
    let ptr = 0;
    const t = Number(tokens[ptr++]);
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = Number(tokens[ptr++]);
        const vals = [];
        const idxs = [];
        const buckets = new Map();
        let ans = null;
        for (let i = 1; i <= n; i++) {
            const v = BigInt(tokens[ptr++]);
            if (ans !== null || v === 0n) continue;
            const b = msbBig(v);
            let list = buckets.get(b);
            if (!list) {
                list = [];
                buckets.set(b, list);
            }
            list.push(i);
            if (list.length === 4) {
                ans = list[0] + ' ' + list[1] + ' ' + list[2] + ' ' + list[3];
            } else {
                vals.push(v);
                idxs.push(i);
            }
        }
        if (ans === null) {
            const m = vals.length;
            for (let i = 0; i < m && ans === null; i++) {
                const ai = vals[i];
                for (let j = i + 1; j < m && ans === null; j++) {
                    const aj = vals[j];
                    const xij = ai ^ aj;
                    for (let k = j + 1; k < m && ans === null; k++) {
                        const ak = vals[k];
                        if (xij >= ak) continue;
                        const xjk = aj ^ ak;
                        if (ai <= xjk) continue;
                        for (let l = k + 1; l < m; l++) {
                            const al = vals[l];
                            if (xjk < al && aj > (ak ^ al)) {
                                ans = idxs[i] + ' ' + idxs[j] + ' ' + idxs[k] + ' ' + idxs[l];
                                break;
                            }
                        }
                    }
                }
            }
        }
        out.push(ans === null ? '-1' : ans);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
