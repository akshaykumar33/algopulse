var makeSimilar = function(nums, target) {
    const e1 = [];
    const o1 = [];
    const e2 = [];
    const o2 = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] % 2 === 0) e1.push(nums[i]);
        else o1.push(nums[i]);
        if (target[i] % 2 === 0) e2.push(target[i]);
        else o2.push(target[i]);
    }
    e1.sort((a, b) => a - b);
    o1.sort((a, b) => a - b);
    e2.sort((a, b) => a - b);
    o2.sort((a, b) => a - b);
    let diff = 0;
    for (let i = 0; i < e1.length; i++) diff += Math.abs(e1[i] - e2[i]);
    for (let i = 0; i < o1.length; i++) diff += Math.abs(o1[i] - o2[i]);
    return diff / 4;
};
