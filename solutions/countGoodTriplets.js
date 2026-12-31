var countGoodTriplets = function(arr, a, b, c) {
    const n = arr.length;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const ai = arr[i];
        for (let j = i + 1; j < n; j++) {
            const aj = arr[j];
            if (Math.abs(ai - aj) > a) continue;
            for (let k = j + 1; k < n; k++) {
                const ak = arr[k];
                if (Math.abs(aj - ak) <= b && Math.abs(ai - ak) <= c) {
                    ans++;
                }
            }
        }
    }
    return ans;
};
