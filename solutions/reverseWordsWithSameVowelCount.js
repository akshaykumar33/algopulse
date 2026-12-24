var reverseWords = function(s) {
    const words = s.split(' ');
    const countVowels = (w) => {
        let cnt = 0;
        for (let i = 0; i < w.length; i++) {
            const ch = w[i];
            if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') cnt++;
        }
        return cnt;
    };
    const target = countVowels(words[0]);
    for (let i = 1; i < words.length; i++) {
        if (countVowels(words[i]) === target) {
            words[i] = words[i].split('').reverse().join('');
        }
    }
    return words.join(' ');
};
