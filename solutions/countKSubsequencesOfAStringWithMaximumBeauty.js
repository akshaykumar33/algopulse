var countKSubsequencesWithMaxBeauty = function(s, k) {
  const MOD = 1000000007n;
  const freq = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - 97]++;
  }

  const vals = [];
  for (let i = 0; i < 26; i++) {
    if (freq[i] > 0) vals.push(freq[i]);
  }
  if (vals.length < k) return 0;

  vals.sort((a, b) => b - a);
  const cutoff = vals[k - 1];
  let gt = 0;
  let eq = 0;
  let ans = 1n;

  for (let i = 0; i < vals.length; i++) {
    if (vals[i] > cutoff) {
      gt++;
      ans = (ans * BigInt(vals[i])) % MOD;
    } else if (vals[i] === cutoff) {
      eq++;
    }
  }

  const need = k - gt;
  let comb = 1;
  for (let i = 0; i < need; i++) {
    comb = (comb * (eq - i)) / (i + 1);
  }
  ans = (ans * BigInt(comb)) % MOD;

  const cBig = BigInt(cutoff);
  for (let i = 0; i < need; i++) {
    ans = (ans * cBig) % MOD;
  }

  return Number(ans);
};
