var sortVowels = function(s) {
  const vowelIdx = (ch) => {
    if (ch === 'a') return 0;
    if (ch === 'e') return 1;
    if (ch === 'i') return 2;
    if (ch === 'o') return 3;
    if (ch === 'u') return 4;
    return -1;
  };
  const chars = ['a', 'e', 'i', 'o', 'u'];
  const freq = [0, 0, 0, 0, 0];
  const first = [-1, -1, -1, -1, -1];
  const n = s.length;

  for (let i = 0; i < n; i++) {
    const vi = vowelIdx(s[i]);
    if (vi !== -1) {
      freq[vi]++;
      if (first[vi] === -1) first[vi] = i;
    }
  }

  const order = [];
  for (let i = 0; i < 5; i++) {
    if (freq[i] > 0) order.push(i);
  }
  order.sort((a, b) => (freq[b] !== freq[a] ? freq[b] - freq[a] : first[a] - first[b]));

  const sortedVowels = [];
  for (let i = 0; i < order.length; i++) {
    const vi = order[i];
    const ch = chars[vi];
    for (let j = 0; j < freq[vi]; j++) {
      sortedVowels.push(ch);
    }
  }

  const out = new Array(n);
  let ptr = 0;
  for (let i = 0; i < n; i++) {
    if (vowelIdx(s[i]) !== -1) {
      out[i] = sortedVowels[ptr++];
    } else {
      out[i] = s[i];
    }
  }
  return out.join('');
};

module.exports = sortVowels;
