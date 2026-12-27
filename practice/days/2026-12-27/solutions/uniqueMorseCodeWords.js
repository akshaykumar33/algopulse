var uniqueMorseRepresentations = function(words) {
  const morse = [
    '.-', '-...', '-.-.', '-..', '.', '..-.', '--.', '....', '..', '.---',
    '-.-', '.-..', '--', '-.', '---', '.--.', '--.-', '.-.', '...', '-',
    '..-', '...-', '.--', '-..-', '-.--', '--..'
  ];
  const set = new Set();
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    let code = '';
    for (let j = 0; j < w.length; j++) {
      code += morse[w.charCodeAt(j) - 97];
    }
    set.add(code);
  }
  return set.size;
};
