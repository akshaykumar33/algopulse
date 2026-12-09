var maxAlternatingSum = function(nums) {
    let e0 = nums[0];
    let o0 = -Infinity;
    let e1 = -Infinity;
    let o1 = -Infinity;
    let ans = e0;
    for (let i = 1; i < nums.length; i++) {
        const x = nums[i];
        const ne0 = Math.max(x, o0 + x);
        const no0 = e0 - x;
        const ne1 = Math.max(e0, o1 + x);
        const no1 = Math.max(o0, e1 - x);
        e0 = ne0;
        o0 = no0;
        e1 = ne1;
        o1 = no1;
        if (e0 > ans) ans = e0;
        if (o0 > ans) ans = o0;
        if (e1 > ans) ans = e1;
        if (o1 > ans) ans = o1;
    }
    return ans;
};
