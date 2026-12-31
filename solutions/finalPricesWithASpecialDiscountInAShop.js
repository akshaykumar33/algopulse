var finalPrices = function(prices) {
    const res = prices.slice();
    const st = [];
    for (let i = 0; i < prices.length; i++) {
        while (st.length > 0 && prices[st[st.length - 1]] >= prices[i]) {
            const j = st.pop();
            res[j] -= prices[i];
        }
        st.push(i);
    }
    return res;
};
