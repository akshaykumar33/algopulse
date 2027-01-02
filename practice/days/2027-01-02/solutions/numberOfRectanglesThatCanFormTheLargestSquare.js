var countGoodRectangles = function(rectangles) {
    let maxLen = 0;
    let cnt = 0;
    for (let i = 0; i < rectangles.length; i++) {
        const s = rectangles[i][0] < rectangles[i][1] ? rectangles[i][0] : rectangles[i][1];
        if (s > maxLen) {
            maxLen = s;
            cnt = 1;
        } else if (s === maxLen) {
            cnt++;
        }
    }
    return cnt;
};
