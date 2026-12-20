var ladderLength = function(beginWord, endWord, wordList) {
    const dict = new Set(wordList);
    if (!dict.has(endWord)) return 0;
    dict.delete(beginWord);
    dict.delete(endWord);
    let front = new Set([beginWord]);
    let back = new Set([endWord]);
    const len = beginWord.length;
    let steps = 1;
    while (front.size > 0 && back.size > 0) {
        if (front.size > back.size) {
            const tmp = front;
            front = back;
            back = tmp;
        }
        const next = new Set();
        for (const word of front) {
            for (let i = 0; i < len; i++) {
                const pref = word.slice(0, i);
                const suff = word.slice(i + 1);
                const orig = word.charCodeAt(i);
                for (let c = 97; c <= 122; c++) {
                    if (c === orig) continue;
                    const cand = pref + String.fromCharCode(c) + suff;
                    if (back.has(cand)) return steps + 1;
                    if (dict.has(cand)) {
                        dict.delete(cand);
                        next.add(cand);
                    }
                }
            }
        }
        front = next;
        steps++;
    }
    return 0;
};
