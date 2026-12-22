var maxValue = function(nums, k) {
    const n = nums.length;
    const MAX = 128;

    function build(arr) {
        const dp = new Array(k + 1);
        for (let j = 0; j <= k; j++) dp[j] = new Uint8Array(MAX);
        dp[0][0] = 1;
        const lists = new Array(k + 1);
        for (let j = 0; j <= k; j++) lists[j] = [];
        lists[0].push(0);

        const res = new Array(n);
        for (let i = 0; i < n; i++) {
            const x = arr[i];
            const top = Math.min(k, i + 1);
            for (let j = top; j >= 1; j--) {
                const prevList = lists[j - 1];
                const cur = dp[j];
                const curList = lists[j];
                for (let p = 0; p < prevList.length; p++) {
                    const nv = prevList[p] | x;
                    if (!cur[nv]) {
                        cur[nv] = 1;
                        curList.push(nv);
                    }
                }
            }
            if (i >= k - 1) {
                res[i] = lists[k].slice();
            }
        }
        return res;
    }

    const left = build(nums);
    const rev = nums.slice().reverse();
    const rightRev = build(rev);

    let ans = 0;
    for (let i = k - 1; i <= n - k - 1; i++) {
        const lList = left[i];
        const rList = rightRev[n - 2 - i];
        for (let a = 0; a < lList.length; a++) {
            const va = lList[a];
            for (let b = 0; b < rList.length; b++) {
                const xorVal = va ^ rList[b];
                if (xorVal > ans) ans = xorVal;
            }
        }
    }
    return ans;
};
