var reportSpam = function(message, bannedWords) {
    const banned = new Set(bannedWords);
    let cnt = 0;
    for (let i = 0; i < message.length; i++) {
        if (banned.has(message[i])) {
            cnt++;
            if (cnt === 2) return true;
        }
    }
    return false;
};
