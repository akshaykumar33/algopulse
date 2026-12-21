'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const MOD = 998244353n;

const modPow = (base, exp) => {
    let res = 1n;
    let b = base % MOD;
    let e = exp;
    while (e > 0n) {
        if (e & 1n) res = (res * b) % MOD;
        b = (b * b) % MOD;
        e >>= 1n;
    }
    return res;
};

function solve() {
    const t = nextInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        const a = new Float64Array(n);
        const b = new Float64Array(n);
        for (let i = 0; i < n; i++) a[i] = nextInt();
        for (let i = 0; i < n; i++) b[i] = nextInt();
        if (n === 1) {
            out.push('0');
            continue;
        }
        b.sort();
        const m = (n * (n - 1)) >> 1;
        const bRatios = new Float64Array(m);
        let idx = 0;
        let bStrict = 0;
        for (let v = 0; v < n; v++) {
            const bv = b[v];
            for (let u = v + 1; u < n; u++) {
                const bu = b[u];
                bRatios[idx++] = (bu - bv) / bv;
                if (bu > bv) bStrict++;
            }
        }
        bRatios.sort();
        const qGt = new Float64Array(m);
        const qLt = new Float64Array(m);
        let gtLen = 0;
        let ltLen = 0;
        let totalWins = 0n;
        const basePairs = BigInt(m);
        const eqPairs = BigInt(bStrict);
        for (let i = 0; i < n; i++) {
            const ai = a[i];
            for (let j = i + 1; j < n; j++) {
                const aj = a[j];
                if (ai === aj) {
                    totalWins += eqPairs;
                } else if (ai < aj) {
                    qGt[gtLen++] = (aj - ai) / ai;
                } else {
                    totalWins += basePairs;
                    qLt[ltLen++] = (ai - aj) / aj;
                }
            }
        }
        const gtView = qGt.subarray(0, gtLen);
        const ltView = qLt.subarray(0, ltLen);
        gtView.sort();
        ltView.sort();
        let pLe = 0;
        for (let i = 0; i < gtLen; i++) {
            const val = gtView[i];
            while (pLe < m && bRatios[pLe] <= val) pLe++;
            totalWins += BigInt(m - pLe);
        }
        let pLt = 0;
        for (let i = 0; i < ltLen; i++) {
            const val = ltView[i];
            while (pLt < m && bRatios[pLt] < val) pLt++;
            totalWins += BigInt(pLt);
        }
        const denom = BigInt(n) * BigInt(n - 1);
        const ans = ((totalWins % MOD) * modPow(denom, MOD - 2n)) % MOD;
        out.push(ans.toString());
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
