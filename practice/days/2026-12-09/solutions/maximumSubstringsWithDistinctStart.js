var maxDistinct = function(s) {
    let mask = 0;
    for (let i = 0; i < s.length; i++) {
        mask |= 1 << (s.charCodeAt(i) - 97);
    }
    let ans = 0;
    while (mask > 0) {
        mask &= mask - 1;
        ans++;
    }
    return ans;
};
