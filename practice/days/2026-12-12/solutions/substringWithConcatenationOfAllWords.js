var findSubstring = function(s, words) {
    const res = [];
    const numWords = words.length;
    const wLen = words[0].length;
    const totalLen = numWords * wLen;
    if (s.length < totalLen) return res;

    const wordId = new Map();
    const needCnt = [];
    for (let i = 0; i < numWords; i++) {
        const w = words[i];
        let id = wordId.get(w);
        if (id === undefined) {
            id = needCnt.length;
            wordId.set(w, id);
            needCnt.push(1);
        } else {
            needCnt[id]++;
        }
    }

    const winCnt = new Int32Array(needCnt.length);
    const touched = [];

    for (let offset = 0; offset < wLen; offset++) {
        let left = offset;
        let count = 0;
        for (let right = offset; right + wLen <= s.length; right += wLen) {
            const w = s.slice(right, right + wLen);
            const id = wordId.get(w);
            if (id === undefined) {
                for (let k = 0; k < touched.length; k++) winCnt[touched[k]] = 0;
                touched.length = 0;
                count = 0;
                left = right + wLen;
            } else {
                if (winCnt[id] === 0) touched.push(id);
                winCnt[id]++;
                count++;
                while (winCnt[id] > needCnt[id]) {
                    const lw = s.slice(left, left + wLen);
                    const lid = wordId.get(lw);
                    winCnt[lid]--;
                    count--;
                    left += wLen;
                }
                if (count === numWords) {
                    res.push(left);
                }
            }
        }
        for (let k = 0; k < touched.length; k++) winCnt[touched[k]] = 0;
        touched.length = 0;
    }

    return res;
};
