var permute = function(n, k) {
    const LIMIT = BigInt(k) + 1n;
    const fact = new Array(n + 1);
    fact[0] = 1n;
    for (let i = 1; i <= n; i++) {
        const v = fact[i - 1] * BigInt(i);
        fact[i] = v > LIMIT ? LIMIT : v;
    }

    function mulCap(a, b) {
        const v = a * b;
        return v > LIMIT ? LIMIT : v;
    }

    let odd = Math.ceil(n / 2);
    let even = Math.floor(n / 2);
    let rem = BigInt(k);
    const used = new Uint8Array(n + 1);
    const ans = [];
    let lastParity = -1;

    for (let pos = 0; pos < n; pos++) {
        let placed = false;
        for (let x = 1; x <= n; x++) {
            if (used[x]) continue;
            const p = x & 1;
            if (pos === 0) {
                if ((n & 1) === 1 && p === 0) continue;
            } else if (p === lastParity) {
                continue;
            }
            const no = odd - p;
            const ne = even - (1 - p);
            const cnt = mulCap(fact[no], fact[ne]);
            if (rem <= cnt) {
                ans.push(x);
                used[x] = 1;
                odd = no;
                even = ne;
                lastParity = p;
                placed = true;
                break;
            }
            rem -= cnt;
        }
        if (!placed) return [];
    }

    return ans;
};
