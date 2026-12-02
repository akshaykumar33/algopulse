var removeAlmostEqualCharacters = function(word) {
    let ans = 0;
    for (let i = 1; i < word.length; i++) {
        const diff = word.charCodeAt(i) - word.charCodeAt(i - 1);
        if (diff >= -1 && diff <= 1) {
            ans++;
            i++;
        }
    }
    return ans;
};
