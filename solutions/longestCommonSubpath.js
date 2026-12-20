var longestCommonSubpath = function(n, paths) {
    paths.sort((a, b) => a.length - b.length);
    const m = paths.length;
    const minLen = paths[0].length;
    const MOD1 = 1000000007;
    const MOD2 = 1000000009;
    const B1 = 131313;
    const B2 = 131319;

    const pow1 = new Float64Array(minLen + 1);
    const pow2 = new Float64Array(minLen + 1);
    pow1[0] = 1;
    pow2[0] = 1;
    for (let i = 1; i <= minLen; i++) {
        pow1[i] = (pow1[i - 1] * B1) % MOD1;
        pow2[i] = (pow2[i - 1] * B2) % MOD2;
    }

    function addKey(map, h1, h2) {
        const cur = map.get(h1);
        if (cur === undefined) {
            map.set(h1, h2);
        } else if (typeof cur === 'number') {
            if (cur !== h2) map.set(h1, [cur, h2]);
        } else {
            for (let i = 0; i < cur.length; i++) {
                if (cur[i] === h2) return;
            }
            cur.push(h2);
        }
    }

    function hasKey(map, h1, h2) {
        const cur = map.get(h1);
        if (cur === undefined) return false;
        if (typeof cur === 'number') return cur === h2;
        for (let i = 0; i < cur.length; i++) {
            if (cur[i] === h2) return true;
        }
        return false;
    }

    function check(len) {
        if (len === 0) return true;
        const p1 = pow1[len];
        const p2 = pow2[len];
        let common = new Map();

        const first = paths[0];
        let h1 = 0;
        let h2 = 0;
        for (let i = 0; i < first.length; i++) {
            const v = first[i] + 1;
            h1 = (h1 * B1 + v) % MOD1;
            h2 = (h2 * B2 + v) % MOD2;
            if (i >= len) {
                const old = first[i - len] + 1;
                h1 = (h1 - old * p1) % MOD1;
                if (h1 < 0) h1 += MOD1;
                h2 = (h2 - old * p2) % MOD2;
                if (h2 < 0) h2 += MOD2;
            }
            if (i >= len - 1) {
                addKey(common, h1, h2);
            }
        }

        for (let idx = 1; idx < m; idx++) {
            const path = paths[idx];
            const next = new Map();
            h1 = 0;
            h2 = 0;
            for (let i = 0; i < path.length; i++) {
                const v = path[i] + 1;
                h1 = (h1 * B1 + v) % MOD1;
                h2 = (h2 * B2 + v) % MOD2;
                if (i >= len) {
                    const old = path[i - len] + 1;
                    h1 = (h1 - old * p1) % MOD1;
                    if (h1 < 0) h1 += MOD1;
                    h2 = (h2 - old * p2) % MOD2;
                    if (h2 < 0) h2 += MOD2;
                }
                if (i >= len - 1 && hasKey(common, h1, h2)) {
                    addKey(next, h1, h2);
                }
            }
            if (next.size === 0) return false;
            common = next;
        }
        return true;
    }

    let lo = 0;
    let hi = minLen;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (check(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
};
