var countPairs = function(coordinates, k) {
    const BASE = 2097152;
    const freq = new Map();
    let ans = 0;
    for (let i = 0; i < coordinates.length; i++) {
        const x = coordinates[i][0];
        const y = coordinates[i][1];
        for (let a = 0; a <= k; a++) {
            const key = (x ^ a) * BASE + (y ^ (k - a));
            const c = freq.get(key);
            if (c !== undefined) ans += c;
        }
        const curKey = x * BASE + y;
        freq.set(curKey, (freq.get(curKey) || 0) + 1);
    }
    return ans;
};
