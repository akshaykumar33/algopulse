var colorTheGrid = function(m, n) {
    const MOD = 1000000007;
    const states = [];
    const maxMask = Math.pow(3, m);
    for (let mask = 0; mask < maxMask; mask++) {
        let cur = mask;
        let prev = -1;
        let ok = true;
        const cols = new Int32Array(m);
        for (let r = 0; r < m; r++) {
            const c = cur % 3;
            if (c === prev) {
                ok = false;
                break;
            }
            cols[r] = c;
            prev = c;
            cur = (cur / 3) | 0;
        }
        if (ok) states.push(cols);
    }
    const s = states.length;
    const compat = Array.from({ length: s }, () => []);
    for (let i = 0; i < s; i++) {
        for (let j = 0; j < s; j++) {
            let ok = true;
            for (let r = 0; r < m; r++) {
                if (states[i][r] === states[j][r]) {
                    ok = false;
                    break;
                }
            }
            if (ok) compat[i].push(j);
        }
    }
    let dp = new Int32Array(s);
    let ndp = new Int32Array(s);
    dp.fill(1);
    for (let col = 1; col < n; col++) {
        ndp.fill(0);
        for (let i = 0; i < s; i++) {
            const v = dp[i];
            if (v === 0) continue;
            const list = compat[i];
            for (let k = 0; k < list.length; k++) {
                const j = list[k];
                let sum = ndp[j] + v;
                if (sum >= MOD) sum -= MOD;
                ndp[j] = sum;
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    let ans = 0;
    for (let i = 0; i < s; i++) {
        ans += dp[i];
        if (ans >= MOD) ans -= MOD;
    }
    return ans;
};
