const EVEN_PALS = [];
const ODD_PALS = [];
for (let len = 1; len <= 9; len++) {
    const halfLen = (len + 1) >> 1;
    let start = 1;
    for (let i = 1; i < halfLen; i++) start *= 10;
    const end = start * 10;
    const oddLen = (len & 1) === 1;
    for (let h = start; h < end; h++) {
        let pal = h;
        let t = oddLen ? ((h / 10) | 0) : h;
        while (t > 0) {
            pal = pal * 10 + (t % 10);
            t = (t / 10) | 0;
        }
        if ((pal & 1) === 0) EVEN_PALS.push(pal);
        else ODD_PALS.push(pal);
    }
}

var minOperations = function(nums) {
    const minDist = (arr, x) => {
        let lo = 0;
        let hi = arr.length - 1;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (arr[mid] === x) return 0;
            if (arr[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        let best = Infinity;
        if (lo < arr.length) best = arr[lo] - x;
        if (hi >= 0) {
            const d = x - arr[hi];
            if (d < best) best = d;
        }
        return best;
    };

    let ans = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        const arr = (x & 1) === 0 ? EVEN_PALS : ODD_PALS;
        ans += minDist(arr, x) / 2;
    }
    return ans;
};
