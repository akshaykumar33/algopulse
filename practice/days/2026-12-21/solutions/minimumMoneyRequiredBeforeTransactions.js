var minimumMoney = function(transactions) {
    let loss = 0;
    let extra = 0;
    for (let i = 0; i < transactions.length; i++) {
        const c = transactions[i][0];
        const b = transactions[i][1];
        if (c > b) {
            loss += c - b;
            if (b > extra) extra = b;
        } else {
            if (c > extra) extra = c;
        }
    }
    return loss + extra;
};
