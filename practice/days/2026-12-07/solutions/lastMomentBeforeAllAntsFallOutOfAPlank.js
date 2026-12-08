var getLastMoment = function(n, left, right) {
    let ans = 0;
    for (let i = 0; i < left.length; i++) {
        if (left[i] > ans) ans = left[i];
    }
    for (let i = 0; i < right.length; i++) {
        const t = n - right[i];
        if (t > ans) ans = t;
    }
    return ans;
};
