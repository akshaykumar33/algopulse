var makeIntegerBeautiful = function(n, target) {
    function digitSum(x) {
        let s = 0;
        while (x > 0) {
            s += x % 10;
            x = Math.floor(x / 10);
        }
        return s;
    }

    let cur = n;
    let mul = 1;
    while (digitSum(cur) > target) {
        cur = Math.floor(cur / 10) + 1;
        mul *= 10;
    }

    return cur * mul - n;
};
