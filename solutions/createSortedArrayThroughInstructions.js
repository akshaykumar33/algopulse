var createSortedArray = function(instructions) {
    const MOD = 1000000007;
    let maxVal = 0;
    for (let i = 0; i < instructions.length; i++) {
        if (instructions[i] > maxVal) maxVal = instructions[i];
    }
    const bit = new Int32Array(maxVal + 1);
    const update = (i) => {
        while (i <= maxVal) {
            bit[i]++;
            i += i & -i;
        }
    };
    const query = (i) => {
        let s = 0;
        while (i > 0) {
            s += bit[i];
            i -= i & -i;
        }
        return s;
    };
    let ans = 0;
    for (let i = 0; i < instructions.length; i++) {
        const x = instructions[i];
        const less = query(x - 1);
        const greater = i - query(x);
        ans += less < greater ? less : greater;
        if (ans >= MOD) ans -= MOD;
        update(x);
    }
    return ans;
};
