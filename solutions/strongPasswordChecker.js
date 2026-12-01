var strongPasswordChecker = function(password) {
  const n = password.length;
  let hasLower = 0, hasUpper = 0, hasDigit = 0;
  for (let i = 0; i < n; i++) {
    const c = password.charCodeAt(i);
    if (c >= 97 && c <= 122) hasLower = 1;
    else if (c >= 65 && c <= 90) hasUpper = 1;
    else if (c >= 48 && c <= 57) hasDigit = 1;
  }
  const missing = 3 - (hasLower + hasUpper + hasDigit);
  let replace = 0, one = 0, two = 0;
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && password[j] === password[i]) j++;
    const len = j - i;
    if (len >= 3) {
      replace += (len / 3) | 0;
      if (len % 3 === 0) one++;
      else if (len % 3 === 1) two++;
    }
    i = j;
  }
  if (n < 6) return Math.max(missing, 6 - n);
  if (n <= 20) return Math.max(missing, replace);
  let del = n - 20;
  let use = Math.min(del, one);
  replace -= use;
  del -= use;
  use = Math.min((del / 2) | 0, two);
  replace -= use;
  del -= use * 2;
  use = Math.min((del / 3) | 0, replace);
  replace -= use;
  return (n - 20) + Math.max(missing, replace);
};
var solve = strongPasswordChecker;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = strongPasswordChecker;
