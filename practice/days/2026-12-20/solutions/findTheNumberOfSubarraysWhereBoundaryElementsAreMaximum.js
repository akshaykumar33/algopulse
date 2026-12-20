var numberOfSubarrays = function(nums) {
    const vals = [];
    const cnts = [];
    let ans = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        while (vals.length > 0 && vals[vals.length - 1] < x) {
            vals.pop();
            cnts.pop();
        }
        if (vals.length > 0 && vals[vals.length - 1] === x) {
            const top = cnts.length - 1;
            cnts[top]++;
            ans += cnts[top];
        } else {
            vals.push(x);
            cnts.push(1);
            ans += 1;
        }
    }
    return ans;
};
