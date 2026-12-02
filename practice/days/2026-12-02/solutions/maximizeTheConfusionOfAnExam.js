var maxConsecutiveAnswers = function(answerKey, k) {
    const n = answerKey.length;
    let left = 0;
    let cntT = 0;
    let cntF = 0;
    let ans = 0;

    for (let right = 0; right < n; right++) {
        if (answerKey[right] === 'T') cntT++;
        else cntF++;

        while (cntT > k && cntF > k) {
            if (answerKey[left] === 'T') cntT--;
            else cntF--;
            left++;
        }

        const len = right - left + 1;
        if (len > ans) ans = len;
    }

    return ans;
};
