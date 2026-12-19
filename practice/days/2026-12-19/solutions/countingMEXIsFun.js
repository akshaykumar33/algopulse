'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function readInt() {
    return Number(data[ptr++]);
}

const MOD = 1000000007;

function solve() {
    const t = readInt();
    const qn = new Int32Array(t);
    const qk = new Int32Array(t);
    const order = new Int32Array(t);
    let maxN = 0;
    for (let i = 0; i < t; i++) {
        qn[i] = readInt();
        qk[i] = readInt();
        order[i] = i;
        if (qn[i] > maxN) maxN = qn[i];
    }
    order.sort((a, b) => qn[a] - qn[b]);
    const ans = new Int32Array(t);
    const dp = new Float64Array(maxN + 2);
    let curN = 1;
    let qi = 0;
    while (qi < t && qn[order[qi]] === 1) {
        const idx = order[qi++];
        ans[idx] = qk[idx] === 1 ? 1 : 0;
    }
    if (qi < t) {
        curN = 2;
        dp[3] = 2;
        while (qi < t) {
            const idx = order[qi];
            const n = qn[idx];
            const k = qk[idx];
            while (curN < n) {
                const inner = curN - 1;
                for (let j = curN + 2; j >= 3; j--) {
                    dp[j] = (dp[j] * inner + dp[j - 1] * 2) % MOD;
                }
                curN++;
            }
            if (k >= 0 && k <= n + 1) {
                ans[idx] = dp[k];
            } else {
                ans[idx] = 0;
            }
            qi++;
        }
    }
    const out = new Array(t);
    for (let i = 0; i < t; i++) {
        out[i] = String(ans[i]);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
