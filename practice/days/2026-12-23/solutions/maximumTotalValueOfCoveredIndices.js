var maxTotal = function(nums, s) {
    const n = nums.length;
    const NEG = -1e15;
    let dpSkip = s.charCodeAt(0) === 48 ? 0 : NEG;
    let dpTake = s.charCodeAt(0) === 49 ? nums[0] : NEG;
    for (let i = 1; i < n; i++) {
        const prevMax = dpSkip > dpTake ? dpSkip : dpTake;
        if (s.charCodeAt(i) === 48) {
            dpSkip = prevMax;
            dpTake = NEG;
        } else {
            const take = prevMax + nums[i];
            const moveLeft = dpSkip + nums[i - 1];
            const skip = moveLeft > dpTake ? moveLeft : dpTake;
            dpSkip = skip;
            dpTake = take;
        }
    }
    return dpSkip > dpTake ? dpSkip : dpTake;
};
