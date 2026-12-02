var stringSequence = function(target) {
  const res = [];
  let pref = '';
  for (let i = 0; i < target.length; i++) {
    const code = target.charCodeAt(i);
    for (let c = 97; c <= code; c++) {
      res.push(pref + String.fromCharCode(c));
    }
    pref += target[i];
  }
  return res;
};
