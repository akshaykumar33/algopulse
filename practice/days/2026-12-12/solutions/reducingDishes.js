var maxSatisfaction = function(satisfaction) {
    const arr = satisfaction.slice().sort((a, b) => b - a);
    let sum = 0;
    let ans = 0;
    for (let i = 0; i < arr.length; i++) {
        if (sum + arr[i] > 0) {
            sum += arr[i];
            ans += sum;
        } else {
            break;
        }
    }
    return ans;
};
