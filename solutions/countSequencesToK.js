var countSequences = function(nums, k) {
    let rem = k;
    let tk2 = 0, tk3 = 0, tk5 = 0;
    while (rem % 2 === 0) { rem /= 2; tk2++; }
    while (rem % 3 === 0) { rem /= 3; tk3++; }
    while (rem % 5 === 0) { rem /= 5; tk5++; }
    if (rem !== 1) return 0;

    const e2 = [0, 0, 1, 0, 2, 0, 1];
    const e3 = [0, 0, 0, 1, 0, 0, 1];
    const e5 = [0, 0, 0, 0, 0, 1, 0];

    const n = nums.length;
    const mid = n >> 1;
    const leftMap = new Map();

    function genLeft(idx, a, b, c) {
        if (idx === mid) {
            const key = (a + 40) * 10000 + (b + 40) * 100 + (c + 40);
            leftMap.set(key, (leftMap.get(key) || 0) + 1);
            return;
        }
        const v = nums[idx];
        const da = e2[v], db = e3[v], dc = e5[v];
        genLeft(idx + 1, a + da, b + db, c + dc);
        genLeft(idx + 1, a - da, b - db, c - dc);
        genLeft(idx + 1, a, b, c);
    }

    let ans = 0;
    function genRight(idx, a, b, c) {
        if (idx === n) {
            const na = tk2 - a;
            const nb = tk3 - b;
            const nc = tk5 - c;
            if (na < -38 || na > 38 || nb < -19 || nb > 19 || nc < -19 || nc > 19) return;
            const key = (na + 40) * 10000 + (nb + 40) * 100 + (nc + 40);
            const cnt = leftMap.get(key);
            if (cnt !== undefined) ans += cnt;
            return;
        }
        const v = nums[idx];
        const da = e2[v], db = e3[v], dc = e5[v];
        genRight(idx + 1, a + da, b + db, c + dc);
        genRight(idx + 1, a - da, b - db, c - dc);
        genRight(idx + 1, a, b, c);
    }

    genLeft(0, 0, 0, 0);
    genRight(mid, 0, 0, 0);
    return ans;
};
