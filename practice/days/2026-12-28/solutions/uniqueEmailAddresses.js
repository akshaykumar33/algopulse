var numUniqueEmails = function(emails) {
  const seen = new Set();
  for (let i = 0; i < emails.length; i++) {
    const email = emails[i];
    const at = email.indexOf('@');
    const domain = email.slice(at);
    let local = '';
    for (let j = 0; j < at; j++) {
      const ch = email[j];
      if (ch === '+') break;
      if (ch !== '.') local += ch;
    }
    seen.add(local + domain);
  }
  return seen.size;
};
