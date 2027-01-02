var countMatches = function(items, ruleKey, ruleValue) {
    const idx = ruleKey === 'type' ? 0 : (ruleKey === 'color' ? 1 : 2);
    let ans = 0;
    for (let i = 0; i < items.length; i++) {
        if (items[i][idx] === ruleValue) ans++;
    }
    return ans;
};
