var numWaterBottles = function(numBottles, numExchange) {
    let ans = numBottles;
    let empty = numBottles;
    while (empty >= numExchange) {
        const gain = Math.floor(empty / numExchange);
        ans += gain;
        empty = (empty % numExchange) + gain;
    }
    return ans;
};
