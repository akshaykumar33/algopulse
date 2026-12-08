var doesValidArrayExist = function(derived) {
  let x = 0;
  for (let i = 0; i < derived.length; i++) {
    x ^= derived[i];
  }
  return x === 0;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(doesValidArrayExist(JSON.parse(lines[i]))));
    }
  }
}

module.exports = doesValidArrayExist;
