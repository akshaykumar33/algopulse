var maxScore = function(s) {
    let rightOnes = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '1') rightOnes++;
    }
    let leftZeros = 0;
    let ans = 0;
    for (let i = 0; i < s.length - 1; i++) {
        if (s[i] === '0') leftZeros++;
        else rightOnes--;
        const score = leftZeros + rightOnes;
        if (score > ans) ans = score;
    }
    return ans;
};
