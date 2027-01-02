var isSumEqual = function(firstWord, secondWord, targetWord) {
    function val(w) {
        let res = 0;
        for (let i = 0; i < w.length; i++) {
            res = res * 10 + (w.charCodeAt(i) - 97);
        }
        return res;
    }
    return val(firstWord) + val(secondWord) === val(targetWord);
};
