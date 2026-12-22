var countPairs = function(nums) {
    const n = nums.length;
    let maxNum = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] > maxNum) maxNum = nums[i];
    }
    const maxLen = String(maxNum).length;
    const freq = new Map();
    const digits = new Int32Array(maxLen);
    const p10 = new Int32Array(maxLen);
    p10[0] = 1;
    for (let i = 1; i < maxLen; i++) p10[i] = p10[i - 1] * 10;

    const seen = new Set();
    let ans = 0;

    for (let idx = 0; idx < n; idx++) {
        const x = nums[idx];
        let tmp = x;
        for (let k = 0; k < maxLen; k++) {
            digits[k] = tmp % 10;
            tmp = Math.floor(tmp / 10);
        }

        seen.clear();
        seen.add(x);

        for (let i = 0; i < maxLen; i++) {
            for (let j = i + 1; j < maxLen; j++) {
                if (digits[i] === digits[j]) continue;
                const d1 = digits[i];
                const d2 = digits[j];
                const v1 = x + (d2 - d1) * p10[i] + (d1 - d2) * p10[j];
                seen.add(v1);

                digits[i] = d2;
                digits[j] = d1;
                for (let a = 0; a < maxLen; a++) {
                    for (let b = a + 1; b < maxLen; b++) {
                        if (digits[a] === digits[b]) continue;
                        const da = digits[a];
                        const db = digits[b];
                        const v2 = v1 + (db - da) * p10[a] + (da - db) * p10[b];
                        seen.add(v2);
                    }
                }
                digits[i] = d1;
                digits[j] = d2;
            }
        }

        for (const v of seen) {
            const c = freq.get(v);
            if (c !== undefined) ans += c;
        }
        freq.set(x, (freq.get(x) || 0) + 1);
    }

    return ans;
};
