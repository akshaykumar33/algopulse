var recoverArray = function(n, sums) {
    sums.sort((a, b) => a - b);
    let cur = sums;
    const ans = [];
    for (let step = 0; step < n; step++) {
        const m = cur.length;
        const d = cur[1] - cur[0];
        const s0 = new Array(m >> 1);
        const s1 = new Array(m >> 1);
        let p0 = 0;
        let p1 = 0;
        if (d === 0) {
            for (let i = 0; i < m; i += 2) {
                s0[p0++] = cur[i];
                s1[p1++] = cur[i + 1];
            }
        } else {
            const used = new Uint8Array(m);
            let r = 0;
            for (let l = 0; l < m; l++) {
                if (used[l]) continue;
                const target = cur[l] + d;
                s0[p0++] = cur[l];
                if (r <= l) r = l + 1;
                while (used[r] || cur[r] < target) r++;
                used[r] = 1;
                s1[p1++] = cur[r];
                r++;
            }
        }
        let hasZero = false;
        for (let i = 0; i < s0.length; i++) {
            if (s0[i] === 0) {
                hasZero = true;
                break;
            }
        }
        if (hasZero) {
            ans.push(d);
            cur = s0;
        } else {
            ans.push(-d);
            cur = s1;
        }
    }
    return ans;
};
