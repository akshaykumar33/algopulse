var fullBloomFlowers = function(flowers, people) {
    const n = flowers.length;
    const starts = new Int32Array(n);
    const ends = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        starts[i] = flowers[i][0];
        ends[i] = flowers[i][1];
    }
    starts.sort();
    ends.sort();
    function upperBound(arr, x) {
        let l = 0, r = arr.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (arr[mid] <= x) l = mid + 1;
            else r = mid;
        }
        return l;
    }
    function lowerBound(arr, x) {
        let l = 0, r = arr.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (arr[mid] < x) l = mid + 1;
            else r = mid;
        }
        return l;
    }
    const ans = new Array(people.length);
    for (let i = 0; i < people.length; i++) {
        ans[i] = upperBound(starts, people[i]) - lowerBound(ends, people[i]);
    }
    return ans;
};
