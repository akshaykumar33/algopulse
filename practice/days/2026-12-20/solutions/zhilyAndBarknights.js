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
        const bNum = new Float64Array(m);
        const bDen = new Float64Array(m);
        const bOrder = new Int32Array(m);
        let idx = 0;
        let bStrict = 0;
        for (let v = 0; v < n; v++) {
            const bv = b[v];
            for (let u = v + 1; u < n; u++) {
                const bu = b[u];
                bNum[idx] = bu;
                bDen[idx] = bv;
                bOrder[idx] = idx;
                idx++;
                if (bu > bv) bStrict++;
            }
        }
        const cmpFrac = (n1, d1, n2, d2) => {
            const p1 = n1 * d2;
            const p2 = n2 * d1;
            const diff = p1 - p2;
            if (diff < -10000) return -1;
            if (diff > 10000) return 1;
            const bp1 = BigInt(n1) * BigInt(d2);
            const bp2 = BigInt(n2) * BigInt(d1);
            return bp1 < bp2 ? -1 : bp1 > bp2 ? 1 : 0;
        };
        bOrder.sort((p, q) => cmpFrac(bNum[p], bDen[p], bNum[q], bDen[q]));
        const sBN = new Float64Array(m);
        const sBD = new Float64Array(m);
        for (let i = 0; i < m; i++) {
            sBN[i] = bNum[bOrder[i]];
            sBD[i] = bDen[bOrder[i]];
        }
        const gtN = new Float64Array(m);
        const gtD = new Float64Array(m);
        const ltN = new Float64Array(m);
        const ltD = new Float64Array(m);
        let gtLen = 0;
        let ltLen = 0;
        let wins = 0n;
        const basePairs = BigInt(m);
        const eqPairs = BigInt(bStrict);
        for (let i = 0; i < n; i++) {
            const ai = a[i];
            for (let j = i + 1; j < n; j++) {
                const aj = a[j];
                if (ai === aj) {
                    wins += eqPairs;
                } else if (ai < aj) {
                    gtN[gtLen] = aj;
                    gtD[gtLen] = ai;
                    gtLen++;
                } else {
                    wins += basePairs;
                    ltN[ltLen] = ai;
                    ltD[ltLen] = aj;
                    ltLen++;
                }
            }
        }
        const gtOrd = new Int32Array(gtLen);
        for (let i = 0; i < gtLen; i++) gtOrd[i] = i;
        gtOrd.sort((p, q) => cmpFrac(gtN[p], gtD[p], gtN[q], gtD[q]));
        const ltOrd = new Int32Array(ltLen);
        for (let i = 0; i < ltLen; i++) ltOrd[i] = i;
        ltOrd.sort((p, q) => cmpFrac(ltN[p], ltD[p], ltN[q], ltD[q]));
        let pLe = 0;
        for (let i = 0; i < gtLen; i++) {
            const q = gtOrd[i];
            const qn = gtN[q];
            const qd = gtD[q];
            while (pLe < m) {
                const diff = sBN[pLe] * qd - qn * sBD[pLe];
                if (diff <= 0) {
                    if (diff === 0 && BigInt(sBN[pLe]) * BigInt(qd) > BigInt(qn) * BigInt(sBD[pLe])) break;
                    pLe++;
                } else {
                    if (BigInt(sBN[pLe]) * BigInt(qd) <= BigInt(qn) * BigInt(sBD[pLe])) pLe++;
                    else break;
                }
            }
            wins += BigInt(m - pLe);
        }
        let pLt = 0;
        for (let i = 0; i < ltLen; i++) {
            const q = ltOrd[i];
            const qn = ltN[q];
            const qd = ltD[q];
            while (pLt < m) {
                const diff = sBN[pLt] * qd - qn * sBD[pLt];
                if (diff < 0) {
                    if (BigInt(sBN[pLt]) * BigInt(qd) >= BigInt(qn) * BigInt(sBD[pLt])) break;
                    pLt++;
                } else {
                    if (BigInt(sBN[pLt]) * BigInt(qd) < BigInt(qn) * BigInt(sBD[pLt])) pLt++;
                    else break;
                }
            }
            wins += BigInt(pLt);
        }
        const denom = BigInt(n) * BigInt(n - 1);
        const ans = ((wins % MOD) * modPow(denom, MOD - 2n)) % MOD;
        out.push(ans.toString());
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
