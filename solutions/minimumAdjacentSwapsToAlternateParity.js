var minSwaps = function(nums) {
    const n = nums.length;
    let evenCnt = 0;
    let costEvenFirst = 0;
    let costOddFirst = 0;
    for (let i = 0; i < n; i++) {
        if ((nums[i] & 1) === 0) {
            costEvenFirst += Math.abs(i - 2 * evenCnt);
            costOddFirst += Math.abs(i - (2 * evenCnt + 1));
            evenCnt++;
        }
    }
    const oddCnt = n - evenCnt;
    if (Math.abs(evenCnt - oddCnt) > 1) return -1;
    if (evenCnt > oddCnt) return costEvenFirst;
    if (oddCnt > evenCnt) return costOddFirst;
    return Math.min(costEvenFirst, costOddFirst);
};
