'use strict';

const fs = require('fs');

const MOD = 998244353;

function solve() {
    const buf = fs.readFileSync(0);
    let pos = 0;
    const len = buf.length;
    function nextInt() {
        while (pos < len && buf[pos] <= 32) pos++;
        let v = 0;
        while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
        return v;
    }
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const t = nextInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        const a = new Int32Array(n);
        const b = new Int32Array(n);
        for (let i = 0; i < n; i++) a[i] = nextInt();
        for (let i = 0; i < n; i++) b[i] = nextInt();
        let dp0 = 1;
        let dp1 = 1;
        for (let i = 1; i < n; i++) {
            let ndp0 = 0;
            let ndp1 = 0;
            if (a[i - 1] <= a[i] && b[i - 1] <= b[i]) {
                ndp0 += dp0;
                ndp1 += dp1;
            }
            if (b[i - 1] <= a[i] && a[i - 1] <= b[i]) {
                ndp0 += dp1;
                ndp1 += dp0;
            }
            dp0 = ndp0 >= MOD ? ndp0 - MOD : ndp0;
            dp1 = ndp1 >= MOD ? ndp1 - MOD : ndp1;
        }
        let ans = dp0 + dp1;
        if (ans >= MOD) ans -= MOD;
        out.push(String(ans));
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
