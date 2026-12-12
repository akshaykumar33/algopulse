var judgePoint24 = function(cards) {
    const solve = (nums) => {
        const len = nums.length;
        if (len === 1) {
            const [n, d] = nums[0];
            return d !== 0 && n === 24 * d;
        }
        for (let i = 0; i < len; i++) {
            for (let j = i + 1; j < len; j++) {
                const rest = [];
                for (let k = 0; k < len; k++) {
                    if (k !== i && k !== j) rest.push(nums[k]);
                }
                const [n1, d1] = nums[i];
                const [n2, d2] = nums[j];
                const cands = [
                    [n1 * d2 + n2 * d1, d1 * d2],
                    [n1 * d2 - n2 * d1, d1 * d2],
                    [n2 * d1 - n1 * d2, d1 * d2],
                    [n1 * n2, d1 * d2]
                ];
                if (n2 !== 0) cands.push([n1 * d2, d1 * n2]);
                if (n1 !== 0) cands.push([n2 * d1, d2 * n1]);
                for (let c = 0; c < cands.length; c++) {
                    rest.push(cands[c]);
                    if (solve(rest)) return true;
                    rest.pop();
                }
            }
        }
        return false;
    };
    return solve(cards.map((v) => [v, 1]));
};
