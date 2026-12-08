var discountPrices = function(sentence, discount) {
  const words = sentence.split(' ');
  const factor = (100 - discount) / 100;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (/^\$\d+$/.test(w)) {
      const val = parseInt(w.slice(1), 10) * factor;
      words[i] = '$' + val.toFixed(2);
    }
  }
  return words.join(' ');
};
