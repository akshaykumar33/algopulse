var passwordStrength = function(password) {
  const seen = new Set();
  let ans = 0;
  for (let i = 0; i < password.length; i++) {
    const ch = password[i];
    if (seen.has(ch)) continue;
    seen.add(ch);
    const c = ch.charCodeAt(0);
    if (c >= 97 && c <= 122) ans += 1;
    else if (c >= 65 && c <= 90) ans += 2;
    else if (c >= 48 && c <= 57) ans += 3;
    else ans += 5;
  }
  return ans;
};
